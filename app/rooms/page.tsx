import type { Metadata } from 'next'
import { Arrow, chat, Contact, Header, rooms } from '../shared'
import Gallery from './gallery'

export const metadata:Metadata = {
  title:'Rooms',
  description:'See the guest rooms at The White Stone Palace in Naini and enquire about availability on WhatsApp.',
}

export default function Rooms(){
  return <>
    <Header rooms/>
    <main id="content">
      <section className="room-heading">
        <p className="label">Guest rooms</p>
        <h1>Room to <em>unwind.</em></h1>
        <p>Explore the details of our rooms in Naini. Ask us which rooms are available for your dates.</p>
        <a className="button" href={chat()}>Check availability <Arrow/></a>
      </section>
      <Gallery images={rooms}/>
      <Contact/>
    </main>
  </>
}
