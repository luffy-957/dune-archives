import React from 'react'
import {NavLink,Link,Outlet,useLocation} from 'react-router-dom'
import {motion,useReducedMotion} from 'framer-motion'
import sections from '../data/sections.json'
import {useArchive} from '../store'
import Terminal from './Terminal'
import Search from './Search'
import Horizon from './Horizon'

function Boot({children}){
  const reduced=useReducedMotion()
  const line='Connecting to Imperial memory banks... Access granted.'
  const [n,set]=React.useState(0)
  React.useEffect(()=>{
    if(reduced || n>=line.length)return
    const timer=setTimeout(()=>set(n+1),32)
    return ()=>clearTimeout(timer)
  },[n,reduced])
  if(reduced || n>=line.length)return children
  return <div className="fixed inset-0 z-10 bg-black grid place-content-center p-6 gap-6">
    <code style={{color:'#ffbd69'}}>{line.slice(0,n)}â–ˆ</code>
    <button autoFocus onClick={()=>set(line.length)}>Skip boot â†’</button>
  </div>
}

export function Dashboard(){
  return <motion.div initial={{opacity:0}} animate={{opacity:1}}>
    <div className="relative overflow-hidden h-72 bg-[#20140e]">
      <Horizon/>
      <div className="absolute inset-0 flex flex-col justify-center px-6 bg-linear-to-r from-[#130f0b] via-[#130f0bb5] to-transparent">
        <span className="text-[#ffc16a] tracking-widest text-xs">IMPERIAL DATABASE / 001</span>
        <h1 className="my-4 text-[#ffe7bd] !text-[clamp(25px,4vw,52px)]">DUNE<br/>ARCHIVES<span className="cursor">_</span></h1>
        <span className="text-[#ffe7bd] max-w-64">An Interactive Encyclopedia of the Known Universe</span>
      </div>
    </div>
    <h2 className="my-6">Archive directory</h2>
    <div className="grid sm:grid-cols-2 gap-3">
      {sections.map((name,i)=><Link key={name} className="panel flex items-center gap-4 !py-4" to={'/section/'+(i+1)}>
        <code>{String(i+1).padStart(2,'0')}</code><strong>{name}</strong><span className="ml-auto">â†—</span>
      </Link>)}
    </div>
  </motion.div>
}

export default function Layout(){
  const {light,toggle}=useArchive()
  const {pathname}=useLocation()
  const content=React.useRef(null)
  React.useEffect(()=>{
    window.scrollTo(0,0)
    content.current?.focus({preventScroll:true})
  },[pathname])
  return <Boot><div className="max-w-7xl mx-auto p-4 md:p-8">
    <a className="sr-only focus:not-sr-only" href="#records" onClick={e=>{e.preventDefault();content.current?.focus()}}>Skip to records</a>
    <header className="flex flex-wrap gap-3 items-center mb-6">
      <Link className="brand mr-auto !text-lg" to="/">â—ˆ DUNE ARCHIVES</Link>
      <a href="#console" onClick={e=>{e.preventDefault();document.querySelector('[name=command]')?.focus()}}>â€º_ Terminal</a>
      <code>â— ONLINE</code>
      <button onClick={()=>toggle('light')}>{light?'Dark':'Light'} desert</button>
    </header>
    <div className="grid md:grid-cols-[220px_1fr] gap-6">
      <nav aria-label="Directory" className="flex overflow-auto md:flex-col gap-1">
        <NavLink to="/" className="p-2 whitespace-nowrap">âŒ‚ Dashboard</NavLink>
        {sections.map((name,i)=><NavLink className="p-2 whitespace-nowrap" key={name} to={'/section/'+(i+1)}>
          <small>{String(i+1).padStart(2,'0')}</small> {name}
        </NavLink>)}
      </nav>
      <main>
        <Search/>
        <div ref={content} id="records" tabIndex={-1} key={pathname}><Outlet/></div>
        <div id="console"><Terminal/></div>
      </main>
    </div>
    <footer className="mt-10 meta">Imperial records // Unofficial fan project</footer>
  </div></Boot>
}
