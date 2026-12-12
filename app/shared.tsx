import Image from 'next/image'
import Link from 'next/link'

const number = '919580193065'
const maps = 'https://www.google.com/maps/search/?api=1&query=The+White+Stone+Palace%2C+Prayagpuram%2C+Naini%2C+Prayagraj'
export function chat(message = 'Hi, I’d like to check room availability at The White Stone Palace. Could you share your room options and rates?') {
  return 'https://wa.me/' + number + '?text=' + encodeURIComponent(message)
}

export function Arrow({direction = 'out'}:{direction?: 'out'|'down'|'right'|'left'|'up'}) {
  return <svg className={'arrow ' + direction} aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M3 12h18m-8-8 8 8-8 8" stroke="currentColor" strokeWidth="1.45"/>
  </svg>
}

function Brand(){
  return <Link href="/" className="brand">
    <Image src="/images/mark.webp" width={46} height={46} alt="" unoptimized/>
    <span>The White Stone Palace</span>
  </Link>
}

export function Header({rooms = false}:{rooms?:boolean}){
  return <header className="top" id="top">
    <a className="skip" href="#content">Skip to content</a>
    <Brand/>
    <nav aria-label="Main">
      <Link href="/" aria-current={!rooms?'page':undefined}>Home</Link>
      <Link href="/rooms" aria-current={rooms?'page':undefined}>Rooms</Link>
      <a href="#location">Location</a>
    </nav>
    <a className="topcta" href={chat()} aria-label="Enquire on WhatsApp">Enquire <Arrow/></a>
  </header>
}

export const rooms = [
  { name:'Teal upholstery', src:'/images/teal-room-clean.webp', alt:'A tall teal tufted headboard, matching cushions and white bedding under warm ceiling lights' },
  { name:'Wood panelling', src:'/images/walnut-room-clean.webp', alt:'Wood panels with slim golden lights above the bedside flowers and brown cushions' },
]

export function Contact(){
  return <>
    <section id="enquire" className="enquiry" aria-labelledby="visit">
      <div>
        <p className="label">Enquiries</p>
        <h2 id="visit">Plan your <em>stay.</em></h2>
      </div>
      <div>
        <p>Send your arrival and departure dates and the number of guests. Our team will confirm room options and rates for your stay.</p>
        <a className="button" href={chat()}>Message on WhatsApp <Arrow/></a>
      </div>
    </section>
    <footer id="location">
      <div className="foot-row">
        <div>
          <p className="label">Location</p>
          <h2>Find us in <em>Naini.</em></h2>
        </div>
        <div className="contact">
          <address>Prayagpuram, near Leprosy Hospital<br/>Naini, Prayagraj, Uttar Pradesh 211008</address>
          <a className="line-link" href={maps}>Get directions <Arrow/></a>
        </div>
        <div className="contact">
          <a href={'tel:+' + number}>+91 95801 93065</a>
          <a className="line-link" href={chat('Hi, I’d like to enquire about the banquet hall at The White Stone Palace. Could you share availability and details?')}>Banquet enquiries <Arrow/></a>
        </div>
      </div>
      <div className="foot-end">
        <Brand/>
        <span>Rooms &nbsp; / &nbsp; Restaurant &nbsp; / &nbsp; Banquet Hall</span>
        <a href="#top">Back to top <Arrow direction="up"/></a>
      </div>
    </footer>
  </>
}
