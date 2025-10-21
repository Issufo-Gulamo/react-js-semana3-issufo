import React from 'react'
import TaskManager from '../components/TaskManager'

const Home = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Bem-vindo ao App - Semana 3</h1>
      <p className="mb-4">Este aplicativo demonstra React, JSX, Tailwind, hooks e integração com API.</p>
      <TaskManager />
    </div>
  )
}

export default Home
