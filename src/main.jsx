import React from 'react'
import {createRoot} from 'react-dom/client'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import {MotionConfig} from 'framer-motion'
import {useArchive} from './store'
import Layout,{Dashboard} from './components/Layout'
import {Entry,Directory} from './components/Entry'
import './style.css'

function App(){
  const {light}=useArchive()
  React.useLayoutEffect(()=>{document.documentElement.classList.toggle('light',light)},[light])
  return <MotionConfig reducedMotion="user">
    <Routes><Route element={<Layout/>}>
      <Route path="/section/:number" element={<Directory/>}/>
      <Route path="/file/:id" element={<Entry/>}/>
      <Route path="*" element={<Dashboard/>}/>
    </Route></Routes>
  </MotionConfig>
}
createRoot(document.getElementById('root')).render(<BrowserRouter><App/></BrowserRouter>)
