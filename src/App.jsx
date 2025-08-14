import { useState } from 'react'
import Sidebar from './Sidebar'
import Header from './Header'
import TeacherChatThread from './TeacherChatThread'
import AssistantChatThread from './AssistantChatThread'
import './App.css'

function App() {
  return (
    <>
      <Sidebar />
      <Header />
      <div className="main-content">
        {/* Main content area */}
      </div>
      <TeacherChatThread />
      <AssistantChatThread />
    </>
  )
}

export default App
