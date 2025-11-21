import React from 'react'
import { useApp } from '../context/AppContext'
export default function Tabs(){
const { openTabs, activeTab, setActiveTab } = useApp()
return (
<div className="top-tabs">
{openTabs.map(t => (
<div key={t} className={`tab ${activeTab===t? 'active':''}`} onClick={()=> setActiveTab(t)}>{t}</div>
))}
</div>
)
}