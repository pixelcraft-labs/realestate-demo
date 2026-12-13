"use client";
import dynamic from "next/dynamic";
import {homes} from "../../lib/data";
const Map=dynamic(()=>import("../../components/Map"),{ssr:false});
export default function Page(){return(<main className="mx-auto max-w-6xl px-5 py-12"><h1 className="mb-2 font-display text-5xl font-semibold">Homes on the map</h1><p className="mb-6 text-sapphire-700">Tap a marker to see the price and open the home.</p><Map homes={homes}/></main>);}
