import Link from "next/link";
export default function Footer(){return(<footer className="mt-16 bg-sapphire-900 text-ice"><div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-3">
<div><div className="font-display text-2xl text-white">Northgate Homes</div><p className="mt-3 text-sm">Local agents helping families buy, sell and rent since 2014.</p></div>
<div><div className="font-semibold text-white">Explore</div><ul className="mt-3 space-y-1 text-sm"><li><Link href="/listings">Listings</Link></li><li><Link href="/map">Map</Link></li><li><Link href="/about">About us</Link></li><li><Link href="/contact">Contact</Link></li></ul></div>
<div><div className="font-semibold text-white">Contact</div><ul className="mt-3 space-y-1 text-sm"><li>hello@northgatehomes.example</li><li>+1 (555) 010-2030</li><li>Mon to Sat, 9am to 6pm</li></ul><div className="mt-3 flex gap-4 text-sm"><a href="#">Instagram</a><a href="#">Facebook</a><a href="#">LinkedIn</a></div></div></div>
<div className="border-t border-white/10 py-4 text-center text-xs">© 2026 Northgate Homes. Demo website with sample listings.</div></footer>);}
