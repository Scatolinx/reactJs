import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [task, setTask] = useState('')
  const [taskALL, setTaskALL] = useState ([])
  function handleTask(event){
    event.preventDefault()
    if(task === ''){
      alert('Voce precisa cadastrar uma tarefa')
      return
    } 
    let lista = [...taskALL, task]
    setTaskALL(lista)
    localStorage.setItem("task", JSON.stringify
    (lista))
    setTask('')
  }
  useEffect(()=>{
    let lista = localStorage.getItem('task')
    lista = JSON.parse(lista)
    if(lista != null && lista.length > 0){
      setTaskALL.lista
    }
  },[])
    function excluirTarefa(index) {
      const novaLista = taskALL.filter((_, i) => i !== index)
      setTaskALL(novaLista)
      localStorage.setItem('task', JSON.stringify(novaLista))
  }
    
  return (
    <div className='container'>
      <h1 className='title'>Cadastro de Tarefas</h1>
    

      <form onSubmit={handleTask} className='form'>
        <label className='label'>Tarefa</label><br />
        <input 
        type="text" 
        placeholder='Digite sua Tarefa'
        valor = {task}
        className='input'
        onChange={(e) => setTask(e.target.value)} 
        /><br /><br />
        <button className='btn'>Adicionar</button>
      </form>

      <h1 className='title'>Minhas Tarefas</h1>

      {taskALL.map((item, ind) => (
        <div className='task-item'>
          <span>
            <strong>{ind + 1}°</strong> {item}
          </span>

          <button 
          className='btn'
          onClick={() => excluirTarefa(ind)}>
          Excluir
          </button>
        </div>
      ))}
    </div>
  )
}

export default App
