import React from 'react'
import { useApp } from '../context/AppContext'
export default function PreviewWindow(){
const { previewFile, closePreview } = useApp()
return (
<div className="preview-panel">
<div style={{height:36,display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0 8px',borderBottom:'1px solid var(--vscode-border)'}}>
<div style={{color:'#333',fontWeight:600}}>{previewFile? previewFile.split('/').pop() : 'Preview'}</div>
<div>
{previewFile && <button onClick={closePreview} style={{background:'transparent',border:'none',cursor:'pointer'}}>Close</button>}
</div>
</div>
<div style={{height:'calc(100% - 36px)'}}>
{previewFile ? (
<iframe src={previewFile} title="preview" style={{width:'100%',height:'100%',border:0}} />
) : (
<div style={{padding:24,color:'#666'}}>Run a page with <code>run about.html</code> or click a file and use the Terminal.</div>
)}
</div>
</div>
)
}