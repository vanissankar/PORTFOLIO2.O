import React, { useState, useRef, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import { FILE_LIST } from '../data/files'


export default function Terminal(){
const { addTerminal, terminalLines, clearTerminal, openFile, runFile } = useApp()
const [input, setInput] = useState('')
const ref = useRef(null)


useEffect(()=>{ if(ref.current) ref.current.scrollTop = ref.current.scrollHeight }, [terminalLines])


function handleCommand(cmdRaw){
const cmd = cmdRaw.trim()
if(!cmd) return
addTerminal(`> ${cmd}`)
const [base, ...rest] = cmd.split(/\s+/)
const arg = rest.join(' ')
if(base === 'help'){
addTerminal('Commands: help, ls, open <file>, run <file>, clear, exit')
return
}
if(base === 'ls'){
addTerminal(FILE_LIST.join(' '))
return
}
if(base === 'open'){
if(FILE_LIST.includes(arg)) openFile(arg)
else addTerminal('File not found: '+arg)
return
}
if(base === 'run'){
if(FILE_LIST.includes(arg)) runFile(arg)
else addTerminal('File not found: '+arg)
return
}
if(base === 'clear'){
clearTerminal(); return
}
addTerminal('Unknown command: '+cmd)
}


function onSubmit(e){ e.preventDefault(); handleCommand(input); setInput('') }


return (
<div className="terminal">
<div ref={ref} style={{height:'calc(100% - 36px)',overflow:'auto',paddingBottom:8}}>
{terminalLines.map((l,i)=> <div key={i} style={{whiteSpace:'pre-wrap'}}>{l}</div>)}
</div>
<form onSubmit={onSubmit} style={{display:'flex',gap:8,alignItems:'center',paddingTop:8}}>
<div style={{color:'#0f0'}}>~$</div>
<input value={input} onChange={e=> setInput(e.target.value)} style={{flex:1,background:'transparent',border:'1px solid #333',padding:8,color:'#9fff9f'}} placeholder="Type a command (help)" />
<button className="btn" style={{background: 'var(--vscode-accent)',color:'white',border:'none',padding:'8px 12px',borderRadius:6}}>Run</button>
</form>
</div>
)
}