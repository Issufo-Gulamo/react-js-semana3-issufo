import React, { useEffect, useState } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { fetchTodos } from '../utils/api'
import Button from './Button'
import Card from './Card'

const FILTERS = { ALL: 'All', ACTIVE: 'Active', COMPLETED: 'Completed' }

const TaskManager = () => {
  const [tasks, setTasks] = useLocalStorage('tasks', [])
  const [input, setInput] = useState('')
  const [filter, setFilter] = useState(FILTERS.ALL)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)
  const [query, setQuery] = useState('')

  useEffect(() => {
    // if tasks empty, fetch some from API as seed
    if (tasks.length === 0) {
      setLoading(true)
      fetchTodos(1, 10)
        .then(data => {
          setTasks(data.map(t => ({ id: t.id, text: t.title, completed: t.completed })))
        })
        .catch(e => setError(String(e)))
        .finally(() => setLoading(false))
    }
  }, [])

  // search + filter + pagination
  const displayed = tasks
    .filter(t => {
      if (filter === FILTERS.ACTIVE) return !t.completed
      if (filter === FILTERS.COMPLETED) return t.completed
      return true
    })
    .filter(t => t.text.toLowerCase().includes(query.toLowerCase()))

  const addTask = () => {
    if (!input.trim()) return
    const newTask = { id: Date.now(), text: input.trim(), completed: false }
    setTasks([newTask, ...tasks])
    setInput('')
  }

  const toggle = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  const remove = (id) => {
    setTasks(tasks.filter(t => t.id !== id))
  }

  const loadMoreFromApi = () => {
    setLoading(true)
    fetchTodos(page + 1, 10)
      .then(data => {
        const mapped = data.map(t => ({ id: Date.now() + Math.random(), text: t.title, completed: t.completed }))
        setTasks(prev => [...prev, ...mapped])
        setPage(p => p + 1)
      })
      .catch(e => setError(String(e)))
      .finally(() => setLoading(false))
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Task Manager</h2>

      <div className="flex gap-2 mb-4">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Nova tarefa"
          className="border p-2 rounded flex-1"
        />
        <Button onClick={addTask}>Adicionar</Button>
      </div>

      <div className="flex gap-2 mb-4 items-center">
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Pesquisar"
          className="border p-2 rounded flex-1"
        />
        <select value={filter} onChange={e => setFilter(e.target.value)} className="border p-2 rounded">
          <option value={FILTERS.ALL}>Todas</option>
          <option value={FILTERS.ACTIVE}>Ativas</option>
          <option value={FILTERS.COMPLETED}>Concluídas</option>
        </select>
      </div>

      {loading && <div className="mb-4">Carregando...</div>}
      {error && <div className="text-red-600 mb-4">Erro: {error}</div>}

      <div className="grid gap-3">
        {displayed.map(t => (
          <Card key={t.id} title={t.text}>
            <div className="flex gap-2">
              <Button variant="secondary" onClick={() => toggle(t.id)}>
                {t.completed ? 'Desmarcar' : 'Concluir'}
              </Button>
              <Button variant="danger" onClick={() => remove(t.id)}>Excluir</Button>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-4 flex gap-2">
        <Button onClick={loadMoreFromApi}>Carregar mais</Button>
        <Button variant="secondary" onClick={() => { setTasks([]); window.location.reload(); }}>Resetar</Button>
      </div>
    </div>
  )
}

export default TaskManager
