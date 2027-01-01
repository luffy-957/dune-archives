import React from 'react'
import {createRoot} from 'react-dom/client'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import {MotionConfig} from 'framer-motion'
import {useArchive} from './store'
import './style.css'

function App(){
  const {light,toggle}=useArchive()
  React.useLayoutEffect(()=>{document.documentElement.classList.toggle('light',light)},[light])
  return <MotionConfig reducedMotion="user">
    <button onClick={()=>toggle('light')}>{light?'Dark':'Light'} desert</button>
    <Routes><Route path="*" element={<h1>Dune Archives</h1>}/></Routes>
  </MotionConfig>
}
createRoot(document.getElementById('root')).render(<BrowserRouter><App/></BrowserRouter>)
