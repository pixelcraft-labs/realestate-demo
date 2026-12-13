import Link from "next/link";
import {money} from "../lib/data";
export default function PropertyCard({h}){return(<Link href={`/property/${h.id}`} className="overflow-hidden rounded-2xl border border-ice bg-white shadow-sm">
<img src={h.img} alt={h.title} className="h-48 w-full object-cover"/><div className="p-4"><div className="font-display text-2xl font-bold text-sapphire-700">{money(h.price)}</div>
<div className="font-semibold">{h.title}</div><div className="text-sm text-sapphire-700/70">{h.area} · {h.beds} bed · {h.baths} bath · {h.sqft.toLocaleString("en-US")} sq ft</div></div></Link>);}
