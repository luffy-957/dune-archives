import React from 'react'
import {useNavigate} from 'react-router-dom'
import records from '../data/records.json'
import {useArchive} from '../store'

function Sound(){
  const {sound,toggle}=useArchive()
  React.useEffect(()=>{
    if(!sound||!window.AudioContext)return
    const ctx=new AudioContext()
    const noise=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate)
    const data=noise.getChannelData(0)
    for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
    const wind=ctx.createBufferSource()
    wind.buffer=noise
    wind.loop=true
    const filter=ctx.createBiquadFilter()
    filter.frequency.value=440
    const gain=ctx.createGain()
    gain.gain.value=.09
    wind.connect(filter).connect(gain).connect(ctx.destination)
    wind.start()
    const gust=setInterval(()=>filter.frequency.setTargetAtTime(200+Math.random()*650,ctx.currentTime,.6),1500)
    function click(){
      ctx.resume()
      const tick=ctx.createBufferSource()
      tick.buffer=noise
      const volume=ctx.createGain()
      volume.gain.value=.055
      volume.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.035)
      tick.connect(volume).connect(ctx.destination)
      tick.start()
      tick.stop(ctx.currentTime+.04)
    }
    document.addEventListener('click',click)
    return ()=>{clearInterval(gust);document.removeEventListener('click',click);ctx.close()}
  },[sound])
  return <button aria-pressed={sound} onClick={()=>toggle('sound')}>Sound {sound?'on':'off'}</button>
}

export default function Terminal(){
  const go=useNavigate()
  const [message,show]=React.useState('')
  function open(r){
    show('Retrieved / '+r.name)
    go('/file/'+r.id)
  }
  function random(){open(records[Math.floor(Math.random()*records.length)])}
  function submit(e){
    e.preventDefault()
    const command=e.target.elements.command.value.trim().toLowerCase()
    e.target.reset()
    switch(command){
      case 'help':return show('help · random · saved · clear · open <name> · hint: try a thumper')
      case 'clear':return show('')
      case 'random':return random()
      case 'saved':return go('/section/saved')
      case 'thumper':return open(records.find(r=>r.id==='worm'))
      case 'muaddib':return open(records.find(r=>r.id==='paul'))
    }
    const hit=command.startsWith('open ')&&records.find(r=>r.name.toLowerCase().includes(command.slice(5)))
    if(hit)return open(hit)
    show('Unknown command or file. Enter help.')
  }
  return <section className="my-5">
    <form className="flex flex-wrap gap-2" onSubmit={submit}>
      <input aria-label="Terminal command" name="command" className="min-w-0 flex-auto" placeholder=">_ enter help"/>
      <button>Run</button>
    </form>
    <div role="status"><code>{message}</code></div>
    <div className="flex gap-2 flex-wrap mt-2">
      <button onClick={random}>↻ Random lore</button><Sound/>
    </div>
  </section>
}
