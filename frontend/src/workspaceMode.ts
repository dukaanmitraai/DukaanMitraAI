import {useEffect,useState} from 'react'
export type WorkspaceMode='Simple'|'Advanced'
const key='dukaanmitra-workspace-mode'
export function useWorkspaceMode(){
 const [mode,setMode]=useState<WorkspaceMode>(()=>localStorage.getItem(key)==='Advanced'?'Advanced':'Simple')
 useEffect(()=>{localStorage.setItem(key,mode)},[mode])
 return [mode,setMode] as const
}
