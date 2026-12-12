import Image from 'next/image'
import Link from 'next/link'
import { Arrow, chat, Footer, Header } from './shared'
import Motion from './motion'
export default function Home(){
 return <><Header/><main id="content">
 <section className="hero"><div className="hero-copy"><p className="eyebrow">A STAY IN NAINI, PRAYAGRAJ</p><h1>The White<br/>Stone <em>Palace.</em></h1><p className="intro">A quiet place to come back to after a day in Prayagraj.</p><div className="hero-actions"><a className="button" href={chat()}>Check availability <Arrow/></a><Link href="/rooms" className="text-link">Explore rooms</Link></div></div><figure className="hero-photo"><Image src="/images/palace.webp" alt="White façade and balconies of The White Stone Palace" fill priority sizes="(max-width: 760px) 100vw, 57vw"/><figcaption><span>THE WHITE STONE PALACE</span><span>NAINI, PRAYAGRAJ</span></figcaption></figure></section>
 <div className="ribbon"><span>01 / THE STAY</span><span>ROOMS · RESTAURANT · BANQUET HALL</span></div>
 <section className="feature" data-reveal><figure><Image src="/images/room-3.webp" fill sizes="(max-width: 760px) 100vw, 50vw" alt="Guest room with a teal upholstered headboard and white bedding"/></figure><div><p className="eyebrow">TAKE A LOOK INSIDE</p><h2>Settle in.<br/><em>Take your time.</em></h2><p>See the rooms before you travel. For current rates, room options and check-in details, ask the hotel directly.</p><Link href="/rooms" className="text-link">See rooms and gallery <Arrow/></Link></div></section>
 <section className="enquiry" data-reveal><p className="eyebrow">02 / PLAN YOUR VISIT</p><h2>Coming to <em>Prayagraj?</em></h2><p>Send us your dates and guest count to check room availability. Planning a gathering? Ask about the banquet hall.</p><div className="hero-actions"><a className="button" href={chat()}>Ask about rooms <Arrow/></a><a className="text-link" href={chat('Hi, I’d like to enquire about the banquet hall at The White Stone Palace. Could you share availability and details?')}>Enquire about events <Arrow/></a></div></section>
 </main><Footer/><Motion/></>
}
