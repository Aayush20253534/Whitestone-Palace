import type { Metadata } from 'next'
import './style.css'
export const metadata: Metadata = {
  title: { default:'The White Stone Palace | Hotel in Naini, Prayagraj', template:'%s | The White Stone Palace' },
  description:'Discover The White Stone Palace in Naini, Prayagraj. Explore the rooms, get directions and enquire directly with the hotel on WhatsApp.',
  icons:{icon:'/images/mark.webp'},
  robots:{index:false,follow:false},
}
export default function Layout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>
}
