import Image from 'next/image'
import Link from 'next/link'
const number='919580193065'
export const maps='https://www.google.com/maps/search/?api=1&query=The+White+Stone+Palace%2C+Prayagpuram%2C+Naini%2C+Prayagraj'
export function chat(message='Hi, I’d like to check room availability at The White Stone Palace. Could you share your room options and rates?') {
  return 'https://wa.me/'+number+'?text='+encodeURIComponent(message)
}
export function Arrow(){return <svg aria-hidden="true" width="12" height="12" viewBox="0 0 16 16" fill="none"><path d="M3 13 13 3M5 3h8v8" stroke="currentColor" strokeWidth="1.5"/></svg>}
export function Header(){
  return <header className="top"><a className="skip" href="#content">Skip to content</a><Link href="/" className="brand"><Image src="/images/mark.webp" width={44} height={44} alt="" /><span>The White Stone Palace<small>NAINI · PRAYAGRAJ</small></span></Link>
  <nav aria-label="Main"><Link href="/rooms">Rooms</Link><Link href="/#location">Location</Link></nav>
  <a className="topcta" href={chat()}>Enquire <Arrow/></a></header>
}
export function Footer(){
 return <footer id="location"><section className="footer-inner"><div><p className="eyebrow">03 / FIND US</p><h2>See you<br/>in <em>Naini.</em></h2></div><div><p>Prayagpuram, near Leprosy Hospital<br/>Naini, Prayagraj, Uttar Pradesh 211008</p><div className="footer-links"><a href={maps}>Get directions <Arrow/></a><a href="tel:+919580193065">+91 95801 93065</a></div></div></section><div className="footer-bottom"><span>The White Stone Palace</span><span>Rooms · Restaurant · Banquet Hall</span></div></footer>
}
