import { useState } from 'react'
import Sidebar from './Sidebar'
import Header from './Header'
import TeacherChatThread from './TeacherChatThread'
import AssistantChatThread from './AssistantChatThread'
import './App.css'

function App() {
  return (
    <div className="app-container">
      <Sidebar />
      <Header />
      <div className="chat-container">
        <TeacherChatThread />
        <AssistantChatThread />
      </div>
    </div>
  )
}

export default App
