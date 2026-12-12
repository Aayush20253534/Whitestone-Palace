import type {Metadata} from 'next'
import Image from 'next/image'
import { Arrow, chat, Footer, Header } from '../shared'
import Motion from '../motion'
export const metadata:Metadata={title:'Rooms',description:'See the guest rooms at The White Stone Palace in Naini and enquire about availability on WhatsApp.'}
export default function Rooms(){
 return <><Header/><main id="content">
 <section className="room-heading"><p className="eyebrow">THE WHITE STONE PALACE / ROOMS</p><h1>Room to <em>unwind.</em></h1><p>Take a look inside. The hotel can confirm which rooms are available for your dates, along with rates and check-in details.</p><a className="button" href={chat()}>Check availability <Arrow/></a></section>
 <section className="gallery" aria-label="Hotel room gallery"><figure><Image src="/images/room-1.webp" alt="Guest bed and warmly lit wood-panelled wall" fill priority sizes="(max-width: 760px) 100vw, 45vw"/></figure><figure><Image src="/images/room-3.webp" alt="Guest room with teal headboard" fill sizes="(max-width: 760px) 100vw, 45vw"/></figure><figure><Image src="/images/room-2.webp" alt="White bedding with brown cushions" fill sizes="(max-width: 760px) 100vw, 45vw"/></figure><figure><Image src="/images/room-4.webp" alt="Television and wall panel in one of the guest rooms" fill sizes="(max-width: 760px) 100vw, 45vw"/></figure></section>
 <section className="enquiry" data-reveal><p className="eyebrow">ENQUIRE DIRECTLY</p><h2>Have dates <em>in mind?</em></h2><p>Tell us your check-in and check-out dates and how many guests are coming.</p><a className="button" href={chat()}>Message the hotel <Arrow/></a></section>
 </main><Footer/><Motion/></>
}
