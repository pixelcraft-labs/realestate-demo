import Listings from "../../components/Listings";
export const metadata={title:"Listings | Northgate Homes"};
export default function Page({searchParams}){return(<main className="mx-auto max-w-6xl px-5 py-12"><h1 className="mb-6 font-display text-5xl font-semibold">Homes for sale</h1>
<Listings t0={searchParams?.type||"all"} m0={+searchParams?.max||0} b0={+searchParams?.beds||0}/></main>);}
