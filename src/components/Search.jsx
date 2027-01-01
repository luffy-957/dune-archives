import React,{useState} from 'react'
import {Link,useNavigate} from 'react-router-dom'
import records from '../data/records.json'
import {useArchive} from '../store'

export default function Search(){
  const [query,set]=useState('')
  const [index,focus]=useState(0)
  const go=useNavigate()
  const {spoilers,toggle,saved}=useArchive()
  const q=query.trim().toLowerCase()
  const matches=q?records.filter(r=>[r.name,r.tag,r.text,...(spoilers?[r.spoiler,r.film]:[])]
    .join(' ').toLowerCase().includes(q))
    .sort((a,b)=>Number(b.name.toLowerCase().includes(q))-Number(a.name.toLowerCase().includes(q))):[]
  function choose(r){
    if(!r)return
    set('')
    go('/file/'+r.id)
  }
  function keys(e){
    if(e.key==='Escape')set('')
    if(e.key==='Enter')choose(matches[index])
    if(['ArrowDown','ArrowUp'].includes(e.key)&&matches.length){
      e.preventDefault()
      const next=(index+(e.key==='ArrowDown'?1:-1)+matches.length)%matches.length
      focus(next)
      document.getElementById('match'+next)?.scrollIntoView({block:'nearest'})
    }
  }
  return <div className="flex flex-wrap gap-2 mb-5">
    <div className="relative flex-auto" onBlur={()=>set('')}>
      <input className="w-full" placeholder="⌕ Search all records…" aria-label="Search all records"
        role="combobox" autoComplete="off" aria-autocomplete="list" aria-expanded={!!q}
        aria-controls="matches" aria-activedescendant={matches[index]?'match'+index:undefined}
        value={query} onChange={e=>{set(e.target.value);focus(0)}} onKeyDown={keys}/>
      <div role="listbox" id="matches" aria-label="Suggestions" hidden={!q}
        className="absolute z-5 w-full max-h-64 overflow-auto shadow-xl">
        {!matches.length && <div className="panel">No records</div>}
        {matches.map((r,i)=><div key={r.id} role="option" aria-selected={index===i}
          className={'panel cursor-pointer '+(index===i?'active':'')} id={'match'+i}
          onMouseDown={e=>e.preventDefault()} onClick={()=>choose(r)}>{r.name}</div>)}
      </div>
    </div>
    <button aria-pressed={spoilers} onClick={()=>toggle('spoilers')}>Spoilers {spoilers?'on':'off'}</button>
    <Link className="panel" to="/section/saved">☆ Saved ({saved.length})</Link>
  </div>
}
