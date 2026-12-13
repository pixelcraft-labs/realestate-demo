"use client";
import {useState} from "react";
export default function Page(){
const [sent,setSent]=useState(false);const f="w-full rounded-lg border border-ice bg-white px-3 py-2";
return(<main className="mx-auto max-w-6xl px-5 py-12"><h1 className="mb-8 font-display text-5xl font-semibold">Book a viewing</h1><div className="grid gap-10 sm:grid-cols-2">
{sent?<p className="rounded-2xl border border-sapphire-500 bg-white p-6">Thanks! We’ve received your enquiry and will reply within one working day. (Demo only: nothing was sent.)</p>:
<form onSubmit={e=>{e.preventDefault();setSent(true)}} className="grid gap-4"><input required placeholder="Your name" className={f}/><input required type="email" placeholder="Email" className={f}/><textarea rows={5} placeholder="What are you looking for?" className={f}/><button className="justify-self-start rounded-full bg-sapphire-700 px-6 py-3 font-bold text-white">Send enquiry</button></form>}
<div className="rounded-2xl bg-sapphire-800 p-6 text-ice"><div className="font-display text-2xl text-white">Visit or call us</div><p className="mt-3">12 Northgate Street</p><p>+1 (555) 010-2030</p><p>hello@northgatehomes.example</p><p className="mt-3">Mon to Sat, 9am to 6pm</p></div></div></main>);}
