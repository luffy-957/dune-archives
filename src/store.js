import {create} from 'zustand'
import {persist} from 'zustand/middleware'

export const useArchive = create(persist(set => ({
  light:false, sound:false, spoilers:false, saved:[],
  toggle:key=>set(s=>({[key]:!s[key]})),
  bookmark:id=>set(({saved})=>({saved:saved.includes(id)
    ? saved.filter(x=>x!==id) : [...saved,id]}))
}),{name:'imperial-v1'}))
