'use client'

import { useEffect, useRef } from 'react'
import { Arrow } from './shared'

export default function Motion(){
  const controls = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const panel = controls.current!
    const story = panel.closest<HTMLElement>('.story')!
    const media = matchMedia('(min-width: 960px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)')
    let animation: {revert():void} | undefined
    let generation = 0

    async function setup(){
      const id = ++generation
      animation?.revert()
      if(!media.matches) return
      const [{gsap}, {ScrollTrigger}] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
      if(id !== generation || !media.matches) return
      gsap.registerPlugin(ScrollTrigger)
      const shots = Array.from(story.querySelectorAll('figure'))
      const titles = story.querySelectorAll<HTMLElement>('.copy')
      const captions = story.querySelectorAll('figcaption')
      const counter = panel.querySelector('output')!
      const bar = panel.querySelector('.track i')
      const steps = shots.length - 1
      const buttons = Array.from(panel.querySelectorAll('.progress button'))
      const scroll = panel.querySelector<HTMLButtonElement>('.scroll-label')!

      animation = gsap.context(() => {
        story.dataset.motion = 'on'
        const timeline = gsap.timeline({
          defaults:{ease:'none'},
          scrollTrigger:{trigger:story, start:'top top', end:'bottom bottom', scrub:0.35, invalidateOnRefresh:true},
          onUpdate(){
            const time = this.time()
            const index = Math.round(time)
            if (counter.value === '0' + (index+1)) return
            counter.value = '0' + (index+1)
            buttons[0].setAttribute('aria-disabled', String(index === 0))
            buttons[1].setAttribute('aria-disabled', String(index === steps))
          }
        })
        timeline.fromTo(bar,{scaleX:1/shots.length},{scaleX:1,duration:steps},0)
        shots.forEach((shot,i)=>{
          const photo = shot.querySelector('img')
          if(i>0){
            // An arched opening grows into a full frame as the next room comes into focus.
            timeline.fromTo(shot,{
              clipPath:'inset(100% 45% 0% 45% round 50% 50% 0% 0%)'
            },{
              clipPath:'inset(0% 0% 0% 0% round 0% 0% 0% 0%)',
              duration:0.76, ease:'power2.inOut'
            },i-0.87)
            timeline.set(titles[i],{opacity:1},i-0.5)
            timeline.fromTo(titles[i],{y:24},{y:0,duration:0.29,ease:'power2.out'},i-0.5)
            timeline.fromTo(captions[i],{opacity:0,y:10},{opacity:1,y:0,duration:0.2},i-0.25)
          }
          if(i<steps){
            timeline.to(captions[i],{opacity:0,y:-10,duration:0.2},i+0.28)
            timeline.to(titles[i],{y:-24,duration:0.18,ease:'power1.in'},i+0.32)
            timeline.set(titles[i],{opacity:0},i+0.5)
          }
          timeline.fromTo(photo,{scale:i===1?1.22:1,yPercent:i===1?3:0},{
            scale:i===1?1:i===2?1.32:1.15,
            yPercent:i===1?0:-4,
            duration:i===0?1:i===1?1.76:0.88
          },i===0?0:i-0.88)
        })
        const move = (event:Event) => {
          const trigger = timeline.scrollTrigger!
          const current = Math.round(trigger.progress * steps)
          const dir = event.currentTarget === buttons[0] ? -1 : 1
          const next = current + dir
          if(next>steps && event.currentTarget===scroll) document.getElementById('enquire')?.scrollIntoView({behavior:'smooth'})
          if(next<0 || next>steps) return
          window.scrollTo({top:trigger.start+(trigger.end-trigger.start)*next/steps,behavior:'smooth'})
        }
        buttons.concat(scroll).forEach(button => button.addEventListener('click',move))
        ScrollTrigger.refresh()
        return () => {
          delete story.dataset.motion
          buttons.concat(scroll).forEach(button => button.removeEventListener('click',move))
        }
      }, story)
    }
    function update(){
      setup().catch(() => {
        animation?.revert()
        delete story.dataset.motion
      })
    }
    update()
    media.addEventListener('change',update)
    return () => {
      generation++
      media.removeEventListener('change',update)
      animation?.revert()
    }
  },[])

  return <div className="controls" ref={controls}>
    <button className="scroll-label"><span className="circle"><Arrow direction="down"/></span> Scroll to explore</button>
    <div className="progress">
      <button className="circle" aria-label="Previous photograph" aria-disabled="true"><Arrow direction="left"/></button>
      <output aria-label="Current photograph">01</output><span className="track"><i/></span>03
      <button className="circle" aria-label="Next photograph"><Arrow direction="right"/></button>
    </div>
  </div>
}
