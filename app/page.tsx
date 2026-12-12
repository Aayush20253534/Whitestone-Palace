import Image from 'next/image'
import Link from 'next/link'
import { Arrow, chat, Contact, Header, rooms } from './shared'
import Motion from './motion'

const chapters = [
  {
    label: 'Naini, Prayagraj',
    title: <h1>The White<br/>Stone <em>Palace</em></h1>,
    text: 'Flower-lined balconies on the outside. A quiet place to rest after a day in Prayagraj.',
    name: 'The façade',
    alt: 'The White Stone Palace with flower-lined balconies and the hotel sign at the entrance',
    src: '/images/palace-clean.webp',
  },
  {
    label: 'Inside the palace',
    title: <h2>Settle <em>in.</em></h2>,
    text: 'The light softens at the edges of the ceiling. Deep teal stands out against crisp white linen.',
    name: 'The guest room',
    alt: rooms[0].alt,
    src: rooms[0].src,
  },
  {
    label: 'A closer look',
    title: <h2>Wood <em>&amp; light.</em></h2>,
    text: 'Slender lines of light trace the grain of the wood. A small arrangement of flowers sits on each side of the bed.',
    name: 'The details',
    alt: rooms[1].alt,
    src: rooms[1].src,
  },
]

export default function Home(){
  return <>
    <Header/>
    <main id="content">
      <section className="story" aria-label="A look inside the hotel">
        <div className="stage">
          {chapters.map(({label,title,text,name,src,alt},i) =>
            <article key={src} className="chapter">
              <div className="copy">
                <p className="label">{label}</p>
                {title}
                <p className="intro">{text}</p>
              </div>
              <figure>
                <Image src={src} alt={alt} fill unoptimized preload={i===0} loading={i===0?undefined:'lazy'}/>
                <figcaption><span>0{i+1}</span> {name}</figcaption>
              </figure>
            </article>
          )}
          <div className="actions">
            <a className="button" href={chat()}>Check availability <Arrow/></a>
            <Link className="line-link" href="/rooms">Explore rooms <Arrow direction="right"/></Link>
          </div>
          <a href="#enquire" className="skip">Skip to enquiries</a>
          <Motion/>
        </div>
      </section>
      <Contact/>
    </main>
  </>
}
