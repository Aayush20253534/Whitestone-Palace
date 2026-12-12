import Image from 'next/image'
import Link from 'next/link'
import { Arrow, Contact, Header, rooms, Sun } from './shared'
import Film from './motion'

export default function Home(){
  return <>
    <Header/>
    <main id="content">
      <Film/>
      <section className="inside" id="rooms" aria-labelledby="stay">
        <div className="inside-copy">
          <p className="eyebrow">The rooms</p>
          <h2 id="stay">A quiet place <br/>to <em>return to.</em></h2>
          <p className="body">Deep teal against white linen, or slender lights set into warm wood. Take a closer look at the rooms before your visit to Prayagraj.</p>
          <Link className="line" href="/rooms">View rooms <Arrow/></Link>
        </div>
        <figure className="room-photo tall">
          <Image src={rooms[0].src} fill unoptimized alt={rooms[0].alt}/>
        </figure>
        <figure className="room-photo arch">
          <Image src={rooms[1].src} fill unoptimized alt={rooms[1].alt}/>
          <div className="seal" aria-hidden="true">
            <svg viewBox="0 0 160 160">
              <defs><path id="ring" d="M80,80m-59,0a59,59 0 1,1 118,0a59,59 0 1,1 -118,0"/></defs>
              <text><textPath href="#ring" textLength="369">THE WHITE STONE PALACE  ✦  PRAYAGRAJ  ✦  </textPath></text>
            </svg>
            <Sun/>
          </div>
        </figure>
      </section>
      <Contact/>
    </main>
  </>
}
