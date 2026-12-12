'use client'
import { useEffect } from 'react'
export default function Motion(){
 useEffect(()=>{
  let ctx: {revert():void}|undefined; let cancelled=false
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
  void Promise.all([import('gsap'),import('gsap/ScrollTrigger')]).then(([{gsap},{ScrollTrigger}])=>{
   if(cancelled)return
   gsap.registerPlugin(ScrollTrigger)
   ctx=gsap.matchMedia()
   const mm=ctx as ReturnType<typeof gsap.matchMedia>
   mm.add('(prefers-reduced-motion: no-preference)',()=>{
    const hero=document.querySelector('.hero-copy')
    if(hero)gsap.from(hero,{y:20,opacity:0,duration:.85,ease:'power2.out',clearProps:'all'})
    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach(el=>{
     if(el.getBoundingClientRect().top<innerHeight*.88)return
     gsap.from(el,{y:22,opacity:0,duration:.65,ease:'power2.out',clearProps:'all',scrollTrigger:{trigger:el,start:'top 93%',once:true}})
    })
   })
   mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)',()=>{
    const photo=document.querySelector('.hero-photo img')
    if(photo)gsap.to(photo,{yPercent:4,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}})
   })
  }).catch(()=>{})
  return()=>{cancelled=true;ctx?.revert()}
 },[])
 return null
}
