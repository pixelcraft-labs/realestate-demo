"use client";
import {useState} from "react";
import {homes} from "../lib/data";
import PropertyCard from "./PropertyCard";
export default function Listings({t0="all",m0=0,b0=0}){
const [type,setType]=useState(t0);const [max,setMax]=useState(m0);const [beds,setBeds]=useState(b0);
const list=homes.filter(h=>(type==="all"||h.type===type)&&(!max||h.price<=max)&&h.beds>=beds);
const sel="w-full rounded-lg border border-ice bg-white px-3 py-2";
return(<div><div className="grid gap-3 rounded-2xl border border-ice bg-white p-4 sm:grid-cols-3">
<label className="text-sm">Type<select className={sel} value={type} onChange={e=>setType(e.target.value)}><option value="all">All types</option><option>House</option><option>Apartment</option><option>Villa</option></select></label>
<label className="text-sm">Max price<select className={sel} value={max} onChange={e=>setMax(+e.target.value)}><option value={0}>Any</option><option value={200000}>$200,000</option><option value={400000}>$400,000</option><option value={700000}>$700,000</option></select></label>
<label className="text-sm">Bedrooms<select className={sel} value={beds} onChange={e=>setBeds(+e.target.value)}><option value={0}>Any</option><option value={2}>2+</option><option value={3}>3+</option><option value={4}>4+</option></select></label></div>
<p className="my-5 text-sapphire-700">{list.length} {list.length===1?"home":"homes"} found</p>
{list.length===0&&<p className="rounded-xl border border-dashed border-ice p-8 text-center">No homes match these filters. Try a higher price or fewer bedrooms.</p>}
<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map(h=><PropertyCard key={h.id} h={h}/>)}</div></div>);}
