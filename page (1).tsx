import { signOut } from "@/app/auth/actions";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
export default async function Dashboard() {
  const supabase=await createClient();
  const {data}=await supabase.auth.getClaims();
  if(!data?.claims?.sub) redirect("/login");
  const {data:rows}=await supabase.from("enrollments").select("portal_status").eq("client_visible",true);
  const totals={approved:0,pending_payer:0,pending_client:0,in_progress:0};
  for(const row of rows??[]){const key=row.portal_status as keyof typeof totals;if(key in totals)totals[key]++;}
  return <main className="shell">
    <header><div className="wordmark"><span>C</span>Credify Health</div><form action={signOut}><button className="outline">Sign out</button></form></header>
    <section className="hero"><small>Credentialing overview</small><h1>Enrollment dashboard</h1><p>Click a status to review the related providers, payers and next steps.</p></section>
    <section className="metrics">
      <article><b>Approved</b><strong>{totals.approved}</strong></article>
      <article><b>Pending Payer</b><strong>{totals.pending_payer}</strong></article>
      <article><b>Pending Client</b><strong>{totals.pending_client}</strong></article>
      <article><b>In Progress</b><strong>{totals.in_progress}</strong></article>
    </section>
    <section className="grid">
      <nav><a className="active">Overview</a><a>By Insurance</a><a>By Provider</a><a>Client Action</a><a>Documents</a></nav>
      <article className="content"><h2>By Insurance</h2><p>Each payer and state will appear as a clickable card with group approval, approved providers and pending enrollments.</p><div className="empty"><b>No enrollments imported yet</b><span>The PVC Commercial ClickUp import will populate this view.</span></div></article>
    </section>
  </main>;
}
