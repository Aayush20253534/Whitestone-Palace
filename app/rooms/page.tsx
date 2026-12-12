import type { Metadata } from 'next'
import { Arrow, availability, Contact, Header, rooms, Sun } from '../shared'
import Gallery from './gallery'

export const metadata:Metadata = {
  title:'Rooms',
  description:'See the guest rooms at The White Stone Palace in Naini and enquire about availability on WhatsApp.',
}

export default function Rooms(){
  return <>
    <Header isRooms/>
    <main id="content" className="room-page">
      <section className="room-heading">
        <p className="eyebrow"><Sun/>The rooms</p>
        <h1>Room to <em>unwind.</em></h1>
        <p className="body">Take a closer look at the rooms in Naini. For current rates or a particular room, ask our team about your dates.</p>
        <a className="pill dark" href={availability}>Ask about rooms <Arrow/></a>
      </section>
      <Gallery images={rooms}/>
      <Contact/>
    </main>
  </>
}
