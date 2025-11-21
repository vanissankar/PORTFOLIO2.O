import React, { createContext, useContext, useState } from 'react'
const AppContext = createContext()
export const useApp = () => useContext(AppContext)
export function AppProvider({ children }){
const [openTabs, setOpenTabs] = useState([]) // filenames
const [activeTab, setActiveTab] = useState(null)
const [previewFile, setPreviewFile] = useState(null) // url for iframe
const [terminalLines, setTerminalLines] = useState(["Welcome to Anis' VS Code Portfolio — type 'help'"])


function addTerminal(line){ setTerminalLines(s => [...s, line]) }


function openFile(filename){
if(!openTabs.includes(filename)) setOpenTabs(t => [...t, filename])
setActiveTab(filename)
addTerminal(`Opened ${filename}`)
}


function runFile(filename){
setPreviewFile(`/portfolio/${filename}`)
addTerminal(`Running ${filename} in preview`)
}


function closePreview(){ setPreviewFile(null); addTerminal('Closed preview') }
function clearTerminal(){ setTerminalLines([]) }


return (
<AppContext.Provider value={{ openTabs, activeTab, setActiveTab, openFile, runFile, previewFile, closePreview, terminalLines, setTerminalLines, addTerminal, clearTerminal }}>
{children}
</AppContext.Provider>
)
}