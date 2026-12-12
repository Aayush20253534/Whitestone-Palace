'use client'

import { useEffect, useState } from 'react'

const hotelDate = new Intl.DateTimeFormat('sv-SE', {timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'})
const nextDay = (day:string) => day>='9999-12-31'?'9999-12-31':new Date(Date.parse(day) + 86400000).toISOString().slice(0,10)
const pretty = (day:string) => new Date(day).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})

export default function Enquiry({href}:{href:string}){
  const [today,setToday] = useState('')
  const [arrival,setArrival] = useState('')
  const [departure,setDeparture] = useState('')
  const [guests,setGuests] = useState(2)
  useEffect(()=>setToday(hotelDate.format(new Date())),[])
  const valid = arrival>=today && departure>arrival && arrival.length===10 && departure.length===10
  const message = 'Hi, I’d like to check room availability at The White Stone Palace for '+guests+' guest'+(guests>1?'s':'')+
    (valid?' from '+pretty(arrival)+' to '+pretty(departure):'')+'. Could you share your room options and rates?'
  const url = href.split('?')[0]+'?text='+encodeURIComponent(message)
  return <div className="enquiry">
    {today && <div className="fields">
      <label>Arrival
        <input type="date" min={today} max="9999-12-30" value={arrival} onChange={event=>{
          const day=event.target.value
          setArrival(day)
          if(day && (!departure || departure<=day)) setDeparture(nextDay(day))
          if(!day) setDeparture('')
        }}/>
      </label>
      <label>Departure
        <input type="date" min={arrival?nextDay(arrival):nextDay(today)} max="9999-12-31" value={departure}
          onChange={event=>setDeparture(event.target.value)}/>
      </label>
      <div className="guests">Guests
        <div><button type="button" aria-label="Remove a guest" disabled={guests<=1} onClick={()=>setGuests(guests-1)}>−</button>
          <output aria-label="Number of guests">{guests}</output>
          <button type="button" aria-label="Add a guest" onClick={()=>setGuests(guests+1)}>+</button>
        </div>
      </div>
    </div>}
    {(arrival || departure) && !valid ?
      <p role="alert">Choose an arrival date of today or later and a departure date after it.</p> :
      <a className="pill dark" href={today?url:href}>Enquire on WhatsApp
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4.2 16.5A9.1 9.1 0 1 1 8 20.1L3 21.4Z"/>
          <path fill="currentColor" stroke="none" d="M8 7q-2 1.5-.3 4.5c1 2.4 4.5 5 6.7 5q2.7-.3 2.8-2.5l-2.9-1.5-1.3 1.3a8 8 0 0 1-3.2-3.2l1-1.2L9.6 7Z"/>
        </svg>
      </a>}
  </div>
}
