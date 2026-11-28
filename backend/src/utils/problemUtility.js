const axios = require('axios');

const languageIds = { 'c++': 54, java: 62, javascript: 63 };
const getLanguageById = lang => languageIds[lang.toLowerCase()];

function runnerError(message, status = 502) {
  return Object.assign(new Error(message), { status });
}

async function requestBatch(method, params, data) {
  try {
    const response = await axios.request({
      method,
      url: 'https://judge0-ce.p.rapidapi.com/submissions/batch',
      params: { base64_encoded: 'true', ...params },
      headers: {
        'x-rapidapi-key': process.env.JUDGE0_KEY,
        'x-rapidapi-host': 'judge0-ce.p.rapidapi.com'
      },
      data,
      timeout: 10000
    });
    return response.data;
  } catch (error) {
    const status = error.response?.status;
    if (status === 429) throw runnerError('The code runner is rate-limited. Try again later.', 503);
    if (status === 401 || status === 403) throw runnerError('Judge0 denied access. Check the server API key and subscription.');
    const reason = error.response?.data?.error || error.response?.data?.message;
    if (status === 400 && typeof reason === 'string') throw runnerError(`Judge0 rejected the request: ${reason.slice(0, 300)}`);
    throw runnerError(status ? `Judge0 returned HTTP ${status}.` : 'Could not reach Judge0. Try again later.');
  }
}

async function submitBatch(submissions) {
  const encoded = submissions.map(({ source_code, stdin, expected_output, ...options }) => ({
    ...options,
    source_code: Buffer.from(source_code).toString('base64'),
    stdin: Buffer.from(stdin).toString('base64'),
    expected_output: Buffer.from(expected_output).toString('base64')
  }));
  const result = await requestBatch('POST', {}, { submissions: encoded });
  if (!Array.isArray(result) || result.length !== submissions.length || result.some(item => !item?.token)) {
    throw runnerError('Judge0 did not accept all test cases.');
  }
  return result;
}

async function submitToken(tokens) {
  const deadline = Date.now() + 60000;
  do {
    const result = await requestBatch('GET', { tokens: tokens.join(','), fields: 'status_id,status,time,memory,stdin,expected_output,stdout,stderr,compile_output,message' });
    const cases = result?.submissions;
    if (!Array.isArray(cases) || cases.length !== tokens.length || cases.some(item => !item?.status_id)) {
      throw runnerError('Judge0 returned incomplete test results.');
    }
    if (cases.every(item => item.status_id > 2)) {
      for (const item of cases) {
        for (const field of ['stdin', 'expected_output', 'stdout', 'stderr', 'compile_output', 'message']) {
          if (item[field]) item[field] = Buffer.from(item[field], 'base64').toString('utf8');
        }
      }
      return cases;
    }
    await new Promise(resolve => setTimeout(resolve, 1000));
  } while (Date.now() < deadline);
  throw runnerError('The code runner timed out. Try again.', 504);
}

module.exports = { getLanguageById, submitBatch, submitToken };
