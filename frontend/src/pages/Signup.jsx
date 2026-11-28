import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useDispatch, useSelector } from 'react-redux';
import { NavLink, useNavigate } from 'react-router';
import { Eye, EyeOff, LockKeyhole, Mail, MoveRight, UserRound } from 'lucide-react';
import { registerUser } from '../authSlice';

const signupSchema = z.object({
  firstName: z.string().min(3, 'Name must be at least 3 characters'),
  emailId: z.string().email('Enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters')
});

function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, loading, error } = useSelector(state => state.auth);
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(signupSchema) });

  useEffect(() => {
    if (isAuthenticated) navigate('/');
  }, [isAuthenticated, navigate]);

  return (
    <main className="auth-page">
      <style>{authStyles}</style>
      <section className="auth-card">
        <div className="auth-aside">
          <NavLink to="/signup" className="auth-brand"><span aria-hidden="true">/&gt;</span> ALGONIX</NavLink>
          <div className="auth-aside-copy">
            <span className="auth-eyebrow">THINK · CODE · SOLVE</span>
            <h1>Make your<br /><em>next move.</em></h1>
            <p>Build your problem-solving rhythm, one challenge at a time.</p>
          </div>
          <div className="auth-code" aria-hidden="true"><span>01</span> find your approach()<br /><span>02</span> write clean code<br /><span>03</span> keep getting better</div>
        </div>

        <div className="auth-form-side">
          <div className="auth-heading">
            <span className="auth-mobile-brand"><span aria-hidden="true">/&gt;</span> ALGONIX</span>
            <p className="auth-eyebrow">START YOUR PRACTICE</p>
            <h2>Create your account</h2>
            <p>Join Algonix and start solving.</p>
          </div>

          {error && <p className="auth-error" role="alert">{typeof error === 'string' ? error : 'Account creation failed. Check your details and try again.'}</p>}

          <form onSubmit={handleSubmit(data => dispatch(registerUser(data)))} className="auth-form">
            <label className="auth-label" htmlFor="signup-name">First name</label>
            <div className={`auth-input-wrap ${errors.firstName ? 'has-error' : ''}`}>
              <UserRound size={18} aria-hidden="true" />
              <input id="signup-name" type="text" autoComplete="given-name" placeholder="Your name" aria-invalid={Boolean(errors.firstName)} {...register('firstName')} />
            </div>
            {errors.firstName && <span className="auth-field-error">{errors.firstName.message}</span>}

            <label className="auth-label auth-spaced" htmlFor="signup-email">Email address</label>
            <div className={`auth-input-wrap ${errors.emailId ? 'has-error' : ''}`}>
              <Mail size={18} aria-hidden="true" />
              <input id="signup-email" type="email" autoComplete="email" placeholder="you@example.com" aria-invalid={Boolean(errors.emailId)} {...register('emailId')} />
            </div>
            {errors.emailId && <span className="auth-field-error">{errors.emailId.message}</span>}

            <label className="auth-label auth-spaced" htmlFor="signup-password">Password</label>
            <div className={`auth-input-wrap ${errors.password ? 'has-error' : ''}`}>
              <LockKeyhole size={18} aria-hidden="true" />
              <input id="signup-password" type={showPassword ? 'text' : 'password'} autoComplete="new-password" placeholder="At least 8 characters" aria-invalid={Boolean(errors.password)} {...register('password')} />
              <button className="auth-eye" type="button" onClick={() => setShowPassword(value => !value)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>
            </div>
            {errors.password && <span className="auth-field-error">{errors.password.message}</span>}

            <button className="auth-submit" type="submit" disabled={loading}>{loading ? 'Creating account…' : <>Create account <MoveRight size={18} aria-hidden="true" /></>}</button>
          </form>
          <p className="auth-switch">Already have an account? <NavLink to="/login">Sign in</NavLink></p>
        </div>
      </section>
    </main>
  );
}

const authStyles = `
.auth-page { min-height:calc(100dvh - var(--nav-height)); display:grid; place-items:center; padding:clamp(1rem,4vw,3rem); color:#eaf1eb; background:#101b16; font-family:Inter,system-ui,sans-serif; color-scheme:dark; }
.auth-card { width:min(100%,62rem); min-height:min(42rem,calc(100dvh - var(--nav-height) - 3rem)); display:grid; grid-template-columns:1fr 1fr; overflow:hidden; border:1px solid #33463a; border-radius:1.25rem; background:#18241e; box-shadow:0 30px 80px #0005; }
.auth-aside { display:flex; flex-direction:column; justify-content:space-between; padding:clamp(2rem,5vw,4rem); background:radial-gradient(ellipse at 80% 15%,#35503d 0,transparent 42%),linear-gradient(150deg,#1f3b2b,#12241b 75%); }
.auth-brand,.auth-mobile-brand { display:flex; align-items:center; gap:.65rem; color:#f2f6ed; font-weight:750; letter-spacing:.12em; }
.auth-brand span,.auth-mobile-brand span { display:grid; place-items:center; width:2rem; height:2rem; border-radius:.55rem; background:#d0f59e; color:#173425; font:bold 1rem monospace; letter-spacing:0; }
.auth-aside-copy { margin-block:auto; padding-block:3rem; }
.auth-eyebrow { color:#b6d49f; font-size:.72rem; font-weight:700; letter-spacing:.16em; }
.auth-aside h1 { margin-top:1.2rem; font-size:clamp(3rem,6vw,4.6rem); line-height:.98; letter-spacing:-.07em; font-weight:600; }
.auth-aside h1 em { color:#d0f59e; font-family:Georgia,serif; font-weight:400; }
.auth-aside-copy>p { max-width:20rem; margin-top:1.4rem; color:#cedbd0; line-height:1.7; }
.auth-code { color:#c3d1c5; font: .85rem/2 IBM Plex Mono,monospace; }
.auth-code span { margin-right:.8rem; color:#92b579; }
.auth-form-side { align-self:center; width:100%; max-width:28rem; margin:auto; padding:clamp(1.5rem,5vw,3.5rem); }
.auth-heading h2 { margin-top:.55rem; font-size:2rem; font-weight:650; letter-spacing:-.05em; }
.auth-heading>p:last-child { margin-top:.4rem; color:#aab9ae; }
.auth-mobile-brand { display:none; margin-bottom:2.5rem; }
.auth-form { display:grid; margin-top:2rem; }
.auth-label { margin-bottom:.5rem; color:#d8e2da; font-size:.9rem; font-weight:600; }
.auth-label.auth-spaced { margin-top:1.15rem; }
.auth-input-wrap { display:flex; align-items:center; gap:.7rem; min-height:3.2rem; padding:0 .9rem; border:1px solid #405448; border-radius:.65rem; background:#111c16; color:#9aad9d; transition:border-color .15s,box-shadow .15s; }
.auth-input-wrap:focus-within { border-color:#a5ce83; box-shadow:0 0 0 3px #a5ce8325; }
.auth-input-wrap.has-error { border-color:#e17f75; }
.auth-input-wrap input { width:100%; min-width:0; background:transparent; color:#eef5ef; outline:none; }
.auth-input-wrap input::placeholder { color:#728278; }
.auth-eye { display:grid; place-items:center; padding:.25rem; color:#aab9ae; }
.auth-field-error { margin-top:.4rem; color:#ffaaa0; font-size:.82rem; }
.auth-submit { display:flex; justify-content:center; align-items:center; gap:.6rem; min-height:3.2rem; margin-top:1.75rem; border-radius:.65rem; background:#d0f59e; color:#183321; font-weight:700; transition:background .15s,transform .15s; }
.auth-submit:hover:not(:disabled) { transform:translateY(-1px); background:#e0ffc0; }
.auth-submit:disabled { opacity:.65; }
.auth-switch { margin-top:1.5rem; text-align:center; color:#aab9ae; font-size:.9rem; }
.auth-switch a { color:#d0f59e; font-weight:650; }
.auth-error { margin-top:1.25rem; padding:.75rem; border:1px solid #754b45; border-radius:.6rem; background:#382725; color:#ffe0da; font-size:.9rem; }
.auth-page :focus-visible { outline:2px solid #c7ee9c; outline-offset:3px; }
@media(max-width:42rem) { .auth-card { min-height:0; grid-template-columns:1fr; } .auth-aside { display:none; } .auth-mobile-brand { display:flex; } .auth-form-side { padding:2rem clamp(1.35rem,7vw,2.5rem); } }
`;

export default Signup;
