export async function fetchTodos(page=1, limit=10) {
  const start = (page - 1) * limit
  const res = await fetch(`https://jsonplaceholder.typicode.com/todos?_start=${start}&_limit=${limit}`)
  if (!res.ok) throw new Error('Erro ao buscar todos')
  return res.json()
}
