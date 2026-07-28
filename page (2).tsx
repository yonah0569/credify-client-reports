import { signIn } from "@/app/auth/actions";
export default async function Login({searchParams}:{searchParams:Promise<{error?:string}>}) {
  const {error}=await searchParams;
  return <main className="login">
    <section className="brandPanel">
      <div className="wordmark"><span>C</span>Credify Health</div>
      <div><h1>Your enrollment progress, organized.</h1><p>Review approvals, payer activity, provider status and missing requirements from one secure portal.</p></div>
      <small>Secure client access • Live ClickUp synchronization</small>
    </section>
    <section className="formPanel"><form action={signIn} className="card">
      <h2>Client login</h2><p>Use the email address provided to Credify Health.</p>
      {error?<div className="error">{error}</div>:null}
      <label>Email<input name="email" type="email" required /></label>
      <label>Password<input name="password" type="password" required /></label>
      <button type="submit">Sign in</button>
    </form></section>
  </main>;
}
