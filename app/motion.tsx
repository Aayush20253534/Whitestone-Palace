'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Arrow, Sun } from './shared'

const desktop='/film/palace.mp4'
const mobile='/film/portrait.mp4'
const portrait='(max-aspect-ratio: 4/5)'
const reduced='(prefers-reduced-motion: reduce)'
const duration=16-1/24
const stops=[0,7.35,14.85]
const chapters=[
  {title:<>The White <br/>Stone <em>Palace</em></>, label:'Naini, Prayagraj'},
  {title:<>A shade<br/>of <em>teal.</em></>, label:'The guest rooms'},
  {title:<>A warmer<br/><em>glow.</em></>, label:'The details'},
]
function indexAt(time:number){
  return time<5.22?0:time<10.02?1:2
}

export default function Film(){
  const stage=useRef<HTMLElement>(null)
  const background=useRef<HTMLVideoElement>(null)
  const player=useRef<HTMLVideoElement>(null)
  const modal=useRef<HTMLDialogElement>(null)
  const [current,setCurrent]=useState(0)
  const [ready,setReady]=useState(false)
  const [unavailable,setUnavailable]=useState(false)

  useEffect(()=>{
    const host=stage.current!
    const video=background.current!
    const motion=matchMedia(reduced)
    const vertical=matchMedia(portrait)
    const dataSaver=(navigator as Navigator & {connection?:{saveData?:boolean}}).connection?.saveData
    let frame=0
    let enabled=false
    let lastChapter=0
    let desired=0
    let shown=0
    let lastFrame=0
    let decoded=false

    let previousMove=-Infinity
    let speed=0
    let steps=0
    let tracking=false
    let allowPlay=true

    // While scrolling steadily forward, use continuous decoding. Random seeks
    // are much more expensive, especially on devices with software decoders.
    function follow(now:number){
      const gap=desired-video.currentTime
      const moving=now-previousMove<72 && steps>=2 && speed>=.26 && speed<=5.5
      if(!allowPlay || !moving || gap>.85 || gap<-.025 || video.seeking) return false
      const rate=Math.max(.25,Math.min(6,speed+4*(gap-speed*.04)))
      if(Math.abs(rate-video.playbackRate)>.18) video.playbackRate=rate
      if(!tracking){
        tracking=true
        video.muted=true
        video.play().catch(error=>{
          if(error.name!=='AbortError') allowPlay=false
        })
      }
      shown=video.currentTime
      sync()
      schedule()
      return true
    }
    function stop(){
      if(tracking){
        tracking=false
        video.pause()
        video.playbackRate=1
      }
    }
    // For reverse motion, jumps and final positioning, wait for completion
    // before asking for another frame. Multiple seeks can starve the decoder.
    function draw(now:number){
      frame=0
      if(!enabled) return
      const dt=Math.min(80,now-lastFrame)
      lastFrame=now
      if(follow(now)) return
      stop()
      const gap=desired-shown
      shown=Math.abs(gap)<.018?desired:shown+gap*(1-Math.exp(-dt/84))
      if(!video.seeking && Math.abs(video.currentTime-shown)>1/48) video.currentTime=shown
      if(shown!==desired) frame=requestAnimationFrame(draw)
    }
    function schedule(){
      if(!frame && enabled) frame=requestAnimationFrame(draw)
    }
    function measure(){
      // A late download must not push the rooms or footer out from under a reader.
      if(!enabled && decoded && host.getBoundingClientRect().top>=-1){
        enabled=true
        setReady(true)
        host.dataset.film='ready'
      }
      if(!enabled) return
      const size=host.offsetHeight-host.firstElementChild!.clientHeight
      const progress=-host.getBoundingClientRect().top/Math.max(1,size)
      const next=Math.min(1,Math.max(0,progress))*duration
      if(next!==desired){
        const now=performance.now()
        const interval=now-previousMove
        const delta=next-desired
        if(delta>0 && interval<110){
          const sample=delta*1000/Math.max(interval,8)
          speed=steps?speed*.74+sample*.26:sample
          steps++
        }else{
          steps=speed=0
        }
        desired=next
        previousMove=now
      }
      schedule()
    }
    function sync(){
      if(!enabled)return
      const time=video.currentTime
      const next=indexAt(time)
      host.style.setProperty('--time',String(time/duration))
      if(next!==lastChapter){
        lastChapter=next
        setCurrent(next)
      }
      if(Math.abs(time-desired)>1/48) schedule()
    }
    function loaded(){
      if(motion.matches || dataSaver || !video.videoWidth)return
      decoded=true
      measure()
    }
    function reset(){
      stop()
      previousMove=-Infinity
      steps=speed=0
      decoded=false
      enabled=false
      cancelAnimationFrame(frame)
      frame=0
      lastChapter=desired=shown=0
      delete host.dataset.film
      host.style.removeProperty('--time')
      setCurrent(0)
      setReady(false)
    }
    function setup(){
      reset()
      if(motion.matches || dataSaver){
        video.removeAttribute('src')
        video.load()
        return
      }
      video.src=vertical.matches?mobile:desktop
      video.load()
    }
    video.addEventListener('loadeddata',loaded)
    video.addEventListener('seeked',sync)
    video.addEventListener('error',reset)
    window.addEventListener('scroll',measure,{passive:true})
    window.addEventListener('resize',measure)
    vertical.addEventListener('change',setup)
    motion.addEventListener('change',setup)
    setup()
    return ()=>{
      stop()
      enabled=false
      cancelAnimationFrame(frame)
      video.removeEventListener('loadeddata',loaded)
      video.removeEventListener('seeked',sync)
      video.removeEventListener('error',reset)
      window.removeEventListener('scroll',measure)
      window.removeEventListener('resize',measure)
      vertical.removeEventListener('change',setup)
      motion.removeEventListener('change',setup)
    }
  },[])

  function jump(index:number){
    if(index<0 || index>=stops.length) return
    const host=stage.current!
    const distance=host.offsetHeight-host.firstElementChild!.clientHeight
    const top=host.getBoundingClientRect().top+window.scrollY
    window.scrollTo({top:top+distance*stops[index]/duration,behavior:'smooth'})
  }
  function openFilm(event:React.MouseEvent<HTMLAnchorElement>){
    if(!modal.current?.showModal || event.metaKey || event.ctrlKey || event.shiftKey) return
    event.preventDefault()
    setUnavailable(false)
    const film=player.current!
    modal.current.showModal()
    film.src=matchMedia(portrait).matches?mobile:desktop
    film.play().catch(()=>{if(film.error)setUnavailable(true)})
  }

  return <section className="cinema" aria-label="The hotel in photographs" ref={stage}>
    <div className="screen">
      <div className="scene" aria-hidden="true">
        <picture>
          <source srcSet="/film/arrival-mobile.webp" media={portrait}/>
          <img src="/film/arrival.webp" alt="" fetchPriority="high"/>
        </picture>
        <video muted playsInline preload="auto" ref={background} disablePictureInPicture/>
      </div>
      <div className="hero-copy">
        <div className="titles">
          {chapters.map(({title,label},i)=>
            <div key={label} className={'title '+(current===i?'active':'')} aria-hidden={i!==0}>
              <p className="eyebrow"><Sun/>{label}</p>
              {i===0?<h1>{title}</h1>:<div className="display">{title}</div>}
            </div>
          )}
        </div>
        <div className="actions">
          <Link className="pill light" href="/rooms">Explore rooms <Arrow/></Link>
          <a className="play" href={desktop} onClick={openFilm}>
            <span className="round"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M5 2.6v12.8L15.7 9Z" fill="currentColor"/></svg></span>
            Play film
          </a>
        </div>
      </div>
      <div className="cinema-bottom">
        <a className="scroll" href="#rooms"><Arrow direction="down"/>Discover the rooms</a>
        {ready && <div className="film-nav" role="group" aria-label="Film chapters">
          <span className="numbers" aria-live="polite">0{current+1}<span className="meter"><i/></span>03</span>
          <button aria-label="Previous scene" className="round" aria-disabled={!current} onClick={()=>jump(current-1)}><Arrow direction="left"/></button>
          <button aria-label="Next scene" className="round" aria-disabled={current===2} onClick={()=>jump(current+1)}><Arrow direction="right"/></button>
        </div>}
      </div>
    </div>
    <dialog ref={modal} aria-label="Palace in Light" className="cinema-player"
      onClick={event=>{if(event.target===modal.current)modal.current.close()}}
      onClose={()=>{player.current?.pause()}}>
      <form method="dialog"><button className="round" aria-label="Close film">×</button></form>
      <video controls playsInline onError={()=>setUnavailable(true)} ref={player} preload="none" aria-label="A film made from photographs of the flower-lined palace, teal headboard and illuminated wood panels. Instrumental music only."/>
      {unavailable && <p>Video unavailable. <a href={desktop}>Open the MP4</a></p>}
      <div className="credits"><span>Palace in Light</span> <span>A film made from hotel photographs</span></div>
    </dialog>
  </section>
}
