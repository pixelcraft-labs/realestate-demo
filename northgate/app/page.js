"use client";
import {useState} from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {homes,money} from "../lib/data";
const Map=dynamic(()=>import("../components/Map"),{ssr:false});
export default function Home(){
const [type,setType]=useState("all");const [max,setMax]=useState(0);const [beds,setBeds]=useState(0);const [sent,setSent]=useState(false);
const list=homes.filter(h=>(type==="all"||h.type===type)&&(!max||h.price<=max)&&h.beds>=beds);
const sel="w-full rounded-lg border border-slate-300 bg-white px-3 py-2";
return(<main>
<header className="relative overflow-hidden bg-ink text-white">
<video autoPlay muted loop playsInline poster="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=70" className="absolute inset-0 h-full w-full object-cover"><source src="/hero.mp4" type="video/mp4"/></video>
<div className="absolute inset-0 bg-ink/70"/>
<div className="relative z-10">
<nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5"><span className="text-xl font-bold">Northgate Homes</span>
<div className="hidden gap-6 sm:flex"><a href="#homes">Homes</a><a href="#map">Map</a><a href="#about">About</a><a href="#contact">Contact</a></div></nav>
<div className="mx-auto max-w-6xl px-5 pb-20 pt-16"><h1 className="max-w-2xl text-4xl font-bold sm:text-6xl">Find the home that fits your life.</h1>
<p className="mt-4 max-w-xl text-lg text-white/80">Search homes for sale, see them on the map, and book a viewing with a local agent.</p>
<div className="mt-8 grid max-w-3xl gap-3 rounded-2xl bg-white p-4 text-ink sm:grid-cols-4">
<label className="text-sm">Type<select className={sel} value={type} onChange={e=>setType(e.target.value)}><option value="all">All types</option><option>House</option><option>Apartment</option><option>Villa</option></select></label>
<label className="text-sm">Max price<select className={sel} value={max} onChange={e=>setMax(+e.target.value)}><option value={0}>Any</option><option value={200000}>$200,000</option><option value={400000}>$400,000</option><option value={700000}>$700,000</option></select></label>
<label className="text-sm">Bedrooms<select className={sel} value={beds} onChange={e=>setBeds(+e.target.value)}><option value={0}>Any</option><option value={2}>2+</option><option value={3}>3+</option><option value={4}>4+</option></select></label>
<a href="#homes" className="self-end rounded-lg bg-brass px-4 py-2 text-center font-bold text-white">Search</a></div></div></div></header>

<section id="homes" className="mx-auto max-w-6xl px-5 py-14"><div className="mb-6 flex items-end justify-between"><h2 className="text-3xl font-bold">Featured homes</h2><span className="text-slate-500">{list.length} found</span></div>
{list.length===0&&<p className="rounded-xl border border-dashed p-8 text-center text-slate-500">No homes match these filters. Try a higher price or fewer bedrooms.</p>}
<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map(h=>(<Link key={h.id} href={`/property/${h.id}`} className="overflow-hidden rounded-xl border bg-white">
<img src={h.img} alt={h.title} className="h-48 w-full object-cover"/><div className="p-4"><div className="text-2xl font-bold">{money(h.price)}</div>
<div className="font-semibold">{h.title}</div><div className="text-sm text-slate-500">{h.area} · {h.beds} bed · {h.baths} bath · {h.sqft.toLocaleString("en-US")} sq ft</div></div></Link>))}</div></section>

<section id="map" className="mx-auto max-w-6xl px-5 pb-14"><h2 className="mb-6 text-3xl font-bold">Homes on the map</h2><Map homes={list}/></section>

<section id="about" className="bg-white py-14"><div className="mx-auto grid max-w-6xl gap-10 px-5 sm:grid-cols-2"><div><h2 className="text-3xl font-bold">Local agents who answer the phone.</h2>
<p className="mt-4 text-slate-600">We help families buy, sell and rent. Every listing is visited by our team, and every viewing fits your schedule.</p></div>
<div className="grid grid-cols-2 gap-4">{[["450+","homes sold"],["12","years in business"],["98%","would recommend us"],["7 days","to first viewing"]].map(([a,b])=>(<div key={b} className="rounded-xl border p-5"><div className="text-3xl font-bold text-brass">{a}</div>{b}</div>))}</div></div></section>

<section id="contact" className="mx-auto max-w-6xl px-5 py-14"><h2 className="mb-6 text-3xl font-bold">Book a viewing</h2>
{sent?<p className="max-w-lg rounded-xl border border-brass bg-white p-5">Thanks! We’ve received your enquiry and will reply within one working day. (Demo only: nothing was sent.)</p>:
<form onSubmit={e=>{e.preventDefault();setSent(true)}} className="grid max-w-lg gap-4"><input required placeholder="Your name" className={sel}/><input required type="email" placeholder="Email" className={sel}/><textarea rows={4} placeholder="What are you looking for?" className={sel}/>
<button className="justify-self-start rounded-lg bg-brass px-6 py-3 font-bold text-white">Send enquiry</button></form>}</section>
<footer className="border-t py-6 text-center text-sm text-slate-500">Northgate Homes – demo website with sample listings.</footer>
</main>);}
