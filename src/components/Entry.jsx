import React from 'react'
import {Link,useParams} from 'react-router-dom'
import records from '../data/records.json'
import {useArchive} from '../store'
import {MapView,Family} from './Views'
import sections from '../data/sections.json'

export const find=id=>records.find(r=>r.id===id)
const Missing=()=> <Link to="/">File missing · Return to dashboard</Link>

export function Directory(){
  const {number:key}=useParams()
  const number=Number(key)
  const {saved}=useArchive()
  const [filter,set]=React.useState('')
  const list=records.filter(r=>key==='saved'?saved.includes(r.id):r.section===number)
  const title=key==='saved'?'Saved records':sections[number-1]
  const tag=list.some(r=>r.tag===filter)?filter:''
  if(!title)return <Missing/>
  return <>
    <small>Directory / {key.padStart(2,'0')}</small>
    <h1 className="mb-5">{title}</h1>
    {number===3 && <MapView/>}
    {number===10 ? <Family/> : !list.length ? <p>No records saved yet.</p> :
      <select className="mb-4" aria-label="Filter by tag" value={tag} onChange={e=>set(e.target.value)}>
        <option value="">All tags</option>
        {[...new Set(list.map(r=>r.tag))].map(t=><option key={t}>{t}</option>)}
      </select>}
    {number===8 && <p>Chronology · Dune / Select an event to open its file.</p>}
    <div className={number===8?'grid gap-6 border-l-2 pl-5':'grid gap-3'}>
      {list.filter(r=>!tag||r.tag===tag).map(r=><Link className="panel !p-5" key={r.id} to={'/file/'+r.id}>
        <small>{number===8?'◉ Event ':''}{r.tag}</small>
        <h2>{r.name} ↗</h2>
        <p>{r.text}</p>
      </Link>)}
    </div>
  </>
}

export function Entry(){
  const r=find(useParams().id)
  const {spoilers,saved,bookmark}=useArchive()
  if(!r)return <Missing/>
  return <article className="panel !p-6">
    <Link to={'/section/'+r.section}>← {sections[r.section-1]}</Link>
    <div className="meta mt-10">{r.section===1?'Personnel dossier':'Record'} // {r.tag}</div>
    <h1 className="my-3">{r.name}</h1>
    <p className="text-lg">{r.text}</p>
    {spoilers && r.spoiler && <aside className="panel my-4">
      <small>Novel · Spoilers</small><p>{r.spoiler}</p>
      {r.film && <><small>Film difference · Part Two</small><p>{r.film}</p></>}
    </aside>}
    <button aria-pressed={saved.includes(r.id)} onClick={()=>bookmark(r.id)}>
      {saved.includes(r.id)?'★ Remove bookmark':'☆ Bookmark'}
    </button>
    {r.links && <h2 className="mt-10 mb-4">Linked records</h2>}
    <div className="flex flex-wrap gap-2">
      {r.links?.map(id=><Link className="panel" key={id} to={'/file/'+id}>{find(id).name} ↗</Link>)}
    </div>
  </article>
}
