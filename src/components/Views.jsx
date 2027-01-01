import React from 'react'
import {Link} from 'react-router-dom'
import records from '../data/records.json'
import edges from '../data/relationships.json'
import {useArchive} from '../store'

export function MapView(){
  return <figure className="panel mb-5">
    <figcaption className="meta">Planet index · Schematic only</figcaption>
    <svg viewBox="0 0 400 195" aria-label="Select a planet">
      <defs><pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M20 0H0V20" fill="none" stroke="var(--line)"/>
      </pattern></defs>
      <rect width="400" height="195" fill="url(#grid)" opacity=".5"/>
      <path d="M72 119L220 65 328 113Z" stroke="var(--gold)" fill="none" strokeDasharray="3 6"/>
      {records.filter(r=>r.section===3).map(r=>
        <Link key={r.id} to={'/file/'+r.id} aria-label={r.name}>
          <g transform={'translate('+r.x*4+' '+r.y*1.8+')'} className="group">
            <circle r="27" fill="var(--panel)" stroke="currentColor" strokeDasharray="2 4"/>
            <circle r="19" fill={r.id==='caladan'?'var(--blue)':r.id==='arrakis'?'var(--fire)':'var(--line)'}/>
            <ellipse rx="34" ry="7" fill="none" stroke="currentColor" transform="rotate(-21)"/>
            <text y="46" fill="currentColor" textAnchor="middle">{r.name}</text>
          </g>
        </Link>)}
    </svg>
  </figure>
}

export function Family(){
  const [id,set]=React.useState('paul')
  const spoilers=useArchive(s=>s.spoilers)
  const name=id=>records.find(r=>r.id===id).name
  const relations=edges.filter(e=> (!e.spoiler||spoilers) && [e.from,e.to].includes(id))
  return <div className="text-center">
    <label>Trace relationships <select value={id} onChange={e=>set(e.target.value)}>
      {records.filter(r=>r.section===1).map(r=><option key={r.id} value={r.id}>{r.name}</option>)}
    </select></label>
    <div className="mt-8" aria-live="polite">
      <Link className="meta" to={'/file/'+id}>{name(id)} ↗</Link>
      <div className="mx-auto h-10 w-px bg-current"/>
      <div className="flex flex-wrap gap-4 justify-center border-t pt-5">
        {relations.map(e=>{
          const other=e.from===id?e.to:e.from
          return <button key={other} onClick={()=>set(other)}>
            <small>{e.from===id?e.label:e.inverse}</small><br/>{name(other)}
          </button>
        })}
      </div>
    </div>
    <p className="mx-auto">Choose a relative or associate to follow their connections.</p>
  </div>
}
