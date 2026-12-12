import type { Metadata } from 'next'
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import '@fontsource/manrope/latin-500.css'
import '@fontsource/manrope/latin-700.css'
import './style.css'

export const metadata: Metadata = {
  title: { default:'The White Stone Palace | Hotel in Naini, Prayagraj', template:'%s | The White Stone Palace' },
  description:'Explore the guest rooms at The White Stone Palace in Naini, Prayagraj. Get directions or enquire directly with the hotel on WhatsApp.',
  icons:{icon:'/images/mark.webp'},
  robots:{index:false,follow:false},
}

export default function Layout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>
}
