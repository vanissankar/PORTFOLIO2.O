import React from 'react'
import { AppProvider } from './context/AppContext'
import ActivityBar from './components/ActivityBar'
import Sidebar from './components/Sidebar'
import Tabs from './components/Tabs'
import EditorWindow from './components/EditorWindow'
import PreviewWindow from './components/PreviewWindow'
import Terminal from './components/Terminal'
import StatusBar from './components/StatusBar'


export default function App(){
return (
<AppProvider>
<div className="app-shell">
<div className="editor-area">
<ActivityBar />
<Sidebar />
<div className="main-columns">
<Tabs />
<div className="editor-and-preview">
<EditorWindow />
<PreviewWindow />
</div>
</div>
</div>
<Terminal />
<StatusBar />
</div>
</AppProvider>
)
}