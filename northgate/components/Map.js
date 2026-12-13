"use client";
import "leaflet/dist/leaflet.css";
import {MapContainer,TileLayer,CircleMarker,Popup} from "react-leaflet";
import Link from "next/link";
import {money} from "../lib/data";
export default function Map({homes}){
return(<MapContainer center={[40.73,-73.99]} zoom={12} className="h-[380px] w-full rounded-xl z-0">
<TileLayer attribution="&copy; OpenStreetMap contributors" url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/>
{homes.map(h=>(<CircleMarker key={h.id} center={[h.lat,h.lng]} radius={10} pathOptions={{color:"#b8893b",fillColor:"#b8893b",fillOpacity:.9}}>
<Popup><b>{money(h.price)}</b><br/>{h.title}<br/><Link href={`/property/${h.id}`}>View home</Link></Popup></CircleMarker>))}
</MapContainer>);}
