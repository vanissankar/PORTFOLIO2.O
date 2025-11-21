import React from 'react'
import { FiFolder, FiSearch, FiGitBranch, FiPlay } from 'react-icons/fi'
export default function ActivityBar(){
return (
<div className="activitybar">
<div style={{marginBottom:10,color:'#9da5ad'}}>●</div>
<div style={{marginTop:12,color:'#c7cbd0'}}><FiFolder size={18} /></div>
<div style={{marginTop:14,color:'#c7cbd0'}}><FiSearch size={18} /></div>
<div style={{marginTop:14,color:'#c7cbd0'}}><FiGitBranch size={18} /></div>
<div style={{marginTop:14,color:'#c7cbd0'}}><FiPlay size={18} /></div>
</div>
)
}