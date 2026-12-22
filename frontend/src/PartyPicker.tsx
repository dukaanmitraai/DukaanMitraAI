import {useT} from './i18n'
import {useState,useEffect} from 'react'
import {SearchBox} from './components'
type Party={id:string;name:string;phone?:string;address?:string}
export function PartyPicker({parties,value,onChange,allowEmpty=false,id}:{parties:Party[];value:string;onChange:(id:string)=>void;allowEmpty?:boolean;id?:string}){const _ui=useT();
 const [q,setQ]=useState(''),[expanded,setExpanded]=useState(!value);const selected=parties.find(p=>p.id===value)
 useEffect(()=>{if(value)setExpanded(false)},[value])
 const filtered=parties.filter(p=>(p.name+' '+(p.phone||'')+' '+(p.address||'')).toLowerCase().includes(q.trim().toLowerCase()))
 return <div className="party-picker" id={id}>{selected&&!expanded?<button type="button" className="btn secondary !justify-between w-full" onClick={()=>{setQ('');setExpanded(true)}}><span className="break-all">{selected.name}</span><span>{_ui("Change")}</span></button>:<><SearchBox value={q} onChange={setQ} placeholder="Search name or phone"/><div className="party-options" role="group" aria-label={_ui("Matching parties")}>{allowEmpty&&<button type="button" onClick={()=>{onChange('');setExpanded(false)}}>{_ui("Walk-in / new party")}</button>}{filtered.map(p=><button type="button" onClick={()=>{onChange(p.id);setExpanded(false)}} key={p.id}><strong>{p.name}</strong>{p.phone&&<small>{p.phone}</small>}</button>)}{!filtered.length&&<p className="p-3 muted">{_ui("No matching names")}</p>}</div></>}{allowEmpty&&!selected&&!expanded&&<button type="button" className="btn secondary" onClick={()=>setExpanded(true)}>{_ui("Search existing party")}</button>}</div>
}
