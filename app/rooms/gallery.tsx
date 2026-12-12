'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'

type Photo = {src:string, alt:string, name:string}

export default function Gallery({images}:{images:Photo[]}){
  const lightbox = useRef<HTMLDialogElement>(null)
  const [active,setActive] = useState<Photo>()
  return <section className="gallery" aria-label="Hotel room gallery">
    {images.map((photo,i)=>
      <figure key={photo.src}>
        <a href={photo.src} aria-label={'Enlarge photo of ' + photo.name.toLowerCase()} onClick={e=>{
          if(!lightbox.current?.showModal || e.metaKey || e.ctrlKey || e.shiftKey) return
          e.preventDefault()
          setActive(photo)
          lightbox.current.showModal()
        }}>
          <Image src={photo.src} alt={photo.alt} unoptimized fill loading={i===0?'eager':'lazy'}/>
          <span aria-hidden="true" className="round"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M14 4h6v6M10 20H4v-6M20 4l-6 6M4 20l6-6"/></svg></span>
        </a>
        <figcaption><span>0{i+1}</span> {photo.name}</figcaption>
      </figure>
    )}
    <dialog ref={lightbox} aria-label="Enlarged room photograph" onClick={e=>{
      if(e.target===lightbox.current) lightbox.current.close()
    }}>
      <form method="dialog"><button className="round" aria-label="Close photograph">×</button></form>
      {active && <Image src={active.src} alt={active.alt} width={1024} height={1536} unoptimized/>}
    </dialog>
  </section>
}
