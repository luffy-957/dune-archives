import React from 'react'
import {Link,useParams} from 'react-router-dom'
import records from '../data/records.json'
import sections from '../data/sections.json'

export const find=id=>records.find(r=>r.id===id)
const Missing=()=> <Link to="/">File missing · Return to dashboard</Link>

export function Directory(){
  const number=Number(useParams().number)
  const list=records.filter(r=>r.section===number)
  if(!sections[number-1])return <Missing/>
  return <>
    <small>Directory / {String(number).padStart(2,'0')}</small>
    <h1 className="mb-5">{sections[number-1]}</h1>
    <div className="grid gap-3">
      {list.map(r=><Link className="panel !p-5" key={r.id} to={'/file/'+r.id}>
        <small>{r.tag}</small>
        <h2>{r.name} ↗</h2>
        <p>{r.text}</p>
      </Link>)}
    </div>
  </>
}

export function Entry(){
  const r=find(useParams().id)
  if(!r)return <Missing/>
  return <article className="panel !p-6">
    <Link to={'/section/'+r.section}>← {sections[r.section-1]}</Link>
    <div className="meta mt-10">{r.section===1?'Personnel dossier':'Record'} // {r.tag}</div>
    <h1 className="my-3">{r.name}</h1>
    <p className="text-lg">{r.text}</p>
    {r.links && <h2 className="mt-10 mb-4">Linked records</h2>}
    <div className="flex flex-wrap gap-2">
      {r.links?.map(id=><Link className="panel" key={id} to={'/file/'+id}>{find(id).name} ↗</Link>)}
    </div>
  </article>
}
