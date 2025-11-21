import React from 'react'
import { FILE_LIST } from '../data/files'
import { useApp } from '../context/AppContext'
export default function Sidebar(){
const { openFile } = useApp()
return (
<aside className="sidebar">
<div style={{fontSize:12,fontWeight:700,marginBottom:8}}>EXPLORER</div>
<div style={{fontSize:12,color:'#9da5ad',marginBottom:8}}>portfolio</div>
{FILE_LIST.map(f => (
<div key={f} className="file-item" onClick={()=> openFile(f)}>{f}</div>
))}
</aside>
)
}