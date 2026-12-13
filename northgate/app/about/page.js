const agents=[["Sarah Collins","Senior agent"],["Daniel Reyes","Lettings and sales"]];
export const metadata={title:"About | Northgate Homes"};
export default function Page(){return(<main className="mx-auto max-w-6xl px-5 py-12"><div className="grid gap-10 sm:grid-cols-2"><div><h1 className="font-display text-5xl font-semibold">Local agents who answer the phone.</h1>
<p className="mt-5 text-sapphire-700/80">We help families buy, sell and rent. Every listing is visited by our team, and every viewing fits your schedule.</p></div>
<div className="grid grid-cols-2 gap-4">{[["450+","homes sold"],["12","years in business"],["98%","would recommend us"],["7 days","to first viewing"]].map(([a,b])=>(<div key={b} className="rounded-2xl border border-ice bg-white p-5"><div className="font-display text-4xl font-bold text-sapphire-500">{a}</div>{b}</div>))}</div></div>
<h2 className="mb-6 mt-16 font-display text-4xl font-semibold">Meet your agents</h2>
<div className="grid gap-6 sm:grid-cols-2">{agents.map(([n,r])=>(<div key={n} className="flex items-center gap-4 rounded-2xl border border-ice bg-white p-5"><div className="flex h-16 w-16 items-center justify-center rounded-full bg-sapphire-700 font-display text-2xl text-white">{n[0]}</div><div><div className="font-semibold">{n}</div><div className="text-sm text-sapphire-700/70">{r}</div></div></div>))}</div></main>);}
