import Image from 'next/image'
import Link from 'next/link'
import Enquiry from './enquiry'

const number = '919580193065'
const maps = 'https://www.google.com/maps/search/?api=1&query=The+White+Stone+Palace%2C+Prayagpuram%2C+Naini%2C+Prayagraj'
const banquet = 'Hi, I’d like to enquire about the banquet hall at The White Stone Palace. Could you share availability and details?'
export const availability = 'https://wa.me/' + number + '?text=' + encodeURIComponent('Hi, I’d like to check room availability at The White Stone Palace. Could you share your room options and rates?')

export const rooms = [
  { name:'Deep teal', src:'/images/teal-room-clean.webp', alt:'A tufted teal headboard and matching cushions with white bedding under soft ceiling lights' },
  { name:'Wood & light', src:'/images/walnut-room-clean.webp', alt:'Wood panelling with thin strips of light above white pillows and flowers on the bedside tables' },
]

export function Arrow({direction = 'out'}:{direction?: 'out'|'down'|'right'|'left'|'up'}) {
  return <svg className={'arrow ' + direction} aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none">
    <path d="M2 12h19m-7-7 7 7-7 7" stroke="currentColor" strokeWidth="1.45"/>
  </svg>
}

export function Sun(){
  return <svg width="42" height="42" viewBox="-21 -21 42 42" aria-hidden="true" className="sun" fill="none" stroke="currentColor">
    {Array.from({length:24},(_,i)=><path key={i} transform={'rotate('+i*15+')'} d={i%2?'M0 -7V-14':'M0 -7V-20'}/>)}
    <circle r="4.5"/>
  </svg>
}

function Brand(){
  return <Link href="/" className="brand" aria-label="The White Stone Palace home">
    <Image src="/images/mark.webp" width={49} height={49} alt="" unoptimized/>
    <span>The White Stone<small>Palace</small></span>
  </Link>
}

export function Header({isRooms=false}:{isRooms?:boolean}){
  return <header className="top" id="top">
    <a className="skip" href="#content">Skip to content</a>
    <Brand/>
    <nav aria-label="Main">
      <Link href="/" aria-current={isRooms?undefined:'page'}>Home</Link>
      <Link href="/rooms" aria-current={isRooms?'page':undefined}>Rooms</Link>
      <a href="#location">Location</a>
    </nav>
    <a className="pill light" href={availability} aria-label="Check availability on WhatsApp">
      <span className="long">Check availability</span><span className="short">Enquire</span> <Arrow/>
    </a>
  </header>
}

export function Contact(){
  return <>
    <section className="plan" id="enquire" aria-labelledby="visit">
      <div>
        <p className="eyebrow">Direct enquiries</p>
        <h2 id="visit">Plan your <em>stay.</em></h2>
        <p className="body">Send your dates to the hotel on WhatsApp. Our team will reply with availability and rates before you book.</p>
      </div>
      <Enquiry href={availability}/>
    </section>
    <footer id="location">
      <div className="foot-grid">
        <div>
          <p className="eyebrow">Location</p>
          <h2>Find us in <em>Naini.</em></h2>
        </div>
        <div className="contact">
          <address>Prayagpuram, near Leprosy Hospital<br/>Naini, Prayagraj, Uttar Pradesh 211008</address>
          <a className="line" href={maps}>Get directions <Arrow/></a>
        </div>
        <div className="contact">
          <a href={'tel:+'+number}>+91 95801 93065</a>
          <a className="line" href={'https://wa.me/'+number+'?text='+encodeURIComponent(banquet)}>Banquet enquiries <Arrow/></a>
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
