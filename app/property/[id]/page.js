import Link from "next/link";
import {homes,money} from "../../../lib/data";
export default function Property({params}){
const h=homes.find(x=>x.id===+params.id);
if(!h)return <main className="p-10">Home not found. <Link href="/" className="underline">Back to homes</Link></main>;
const loan=h.price*0.8,r=0.065/12,n=360,pay=loan*r/(1-Math.pow(1+r,-n));
return(<main className="mx-auto max-w-4xl px-5 py-8"><Link href="/" className="text-sm underline">← Back to homes</Link>
<img src={h.img} alt={h.title} className="mt-4 h-80 w-full rounded-xl object-cover"/>
<div className="mt-6 flex flex-wrap items-end justify-between gap-3"><div><h1 className="text-3xl font-bold">{h.title}</h1><p className="text-slate-500">{h.area} · {h.type}</p></div><div className="text-3xl font-bold">{money(h.price)}</div></div>
<p className="mt-4 text-slate-600">{h.beds} bedrooms · {h.baths} bathrooms · {h.sqft.toLocaleString("en-US")} sq ft</p>
<div className="mt-6 grid gap-4 sm:grid-cols-2"><div className="rounded-xl border bg-white p-5"><h2 className="font-bold">Estimated monthly payment</h2><div className="mt-2 text-2xl font-bold text-brass">{money(Math.round(pay))}</div><p className="text-sm text-slate-500">20% down, 6.5% rate, 30 years. Estimate only.</p></div>
<div className="rounded-xl border bg-white p-5"><h2 className="font-bold">Your agent</h2><p className="mt-2">Sarah Collins</p><p className="text-sm text-slate-500">sarah@northgatehomes.example</p></div></div></main>);}
