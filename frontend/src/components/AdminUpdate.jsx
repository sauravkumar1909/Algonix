import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import axiosClient from '../utils/axiosClient';
import AdminPanel from './AdminPanel';

export default function AdminUpdate() {
  const { problemId } = useParams();
  return <UpdateView key={problemId ?? 'list'} problemId={problemId} />;
}

function UpdateView({ problemId }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    const path = problemId ? `/problem/problemById/${problemId}?edit=true` : '/problem/getAllProblem';
    axiosClient.get(path, { signal: controller.signal })
      .then(response => setData(response.data))
      .catch(err => {
        if (controller.signal.aborted) return;
        const status = err.response?.status;
        if (!problemId && status === 404 && err.response.data === 'Problem is Missing') setData([]);
        else if (status === 401) setError('Your session has expired. Sign in again to edit problems.');
        else if (status === 403) setError('An admin account is required to edit problems.');
        else if (problemId && status === 404) setError('This problem no longer exists.');
        else setError(status ? `Could not load the problem data (HTTP ${status}).` : 'Could not reach the problem API.');
      });
    return () => controller.abort();
  }, [problemId]);

  return (
    <main className="container mx-auto p-6">
      <Link className="link" to={problemId ? '/admin/update' : '/admin'}>
        {problemId ? 'Back to problem list' : 'Back to admin'}
      </Link>
      {error && <p role="alert" className="alert alert-error mt-4">{error}</p>}
      {!error && !data && <p role="status" className="mt-4">Loading…</p>}
      {data && (problemId ? <AdminPanel problem={data} /> : (
        <section className="mt-6">
          <h1 className="text-3xl font-bold mb-4">Update a problem</h1>
          {data.length === 0 && <p>No problems are available to edit.</p>}
          <ul className="divide-y divide-base-300">
            {data.map(problem => (
              <li key={problem._id} className="flex items-center justify-between gap-4 py-3">
                <div>
                  <h2 className="font-semibold">{problem.title}</h2>
                  <p className="text-sm capitalize">{problem.difficulty}</p>
                </div>
                <Link className="btn btn-sm" to={`/admin/update/${problem._id}`} aria-label={`Edit ${problem.title}`}>Edit</Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
