import React, { useEffect, useState } from 'react'
import Editor from '@monaco-editor/react'
import { useApp } from '../context/AppContext'


export default function EditorWindow(){
const { activeTab } = useApp()
const [code, setCode] = useState('')
useEffect(()=>{
if(!activeTab) return setCode('// No file opened')
// fetch file from public/portfolio and load as text
fetch(`/portfolio/${activeTab}`).then(async res=>{
if(!res.ok){ setCode('// Unable to load file'); return }
const text = await res.text()
setCode(text)
}).catch(()=> setCode('// Error loading file'))
},[activeTab])


return (
<div className="editor-panel">
<div style={{height:36,display:'flex',alignItems:'center',paddingLeft:8,color:'#ccc',borderBottom:'1px solid var(--vscode-border)'}}>{activeTab||'No file open'}</div>
<div className="monaco-wrapper">
<Editor height="100%" defaultLanguage="html" theme="vs-dark" value={code} options={{readOnly:true, minimap:{enabled:false}, fontSize:12}} />
</div>
</div>
)
}