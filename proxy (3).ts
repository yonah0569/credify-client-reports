import { createServerClient } from "@supabase/ssr";
import { NextResponse,type NextRequest } from "next/server";
export async function updateSession(request:NextRequest){
  let response=NextResponse.next({request});
  const supabase=createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,{
    cookies:{getAll(){return request.cookies.getAll()},setAll(items){items.forEach(({name,value})=>request.cookies.set(name,value));response=NextResponse.next({request});items.forEach(({name,value,options})=>response.cookies.set(name,value,options));}}
  });
  const {data}=await supabase.auth.getClaims();
  const signedIn=Boolean(data?.claims?.sub),path=request.nextUrl.pathname;
  if(!signedIn&&path.startsWith("/dashboard"))return NextResponse.redirect(new URL("/login",request.url));
  if(signedIn&&path==="/login")return NextResponse.redirect(new URL("/dashboard",request.url));
  return response;
}
