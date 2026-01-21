import { useState, type ChangeEvent, type FormEvent } from 'react'
import './App.css'
import { Form } from './components/TaskForm'


export interface ITask {
  id: number,
  title: string,
  status: boolean
}

export interface ITaskForm extends Omit<ITask, "id" | "status"> { }
export const App = () => {
  const [data, setData] = useState<ITaskForm>({
    title: ""
  })

  const [tasks, setTasks] = useState<ITask[]>([])

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const task: ITask = {
      id: Date.now(),
      title: data.title,
      status: false
    }
    setTasks(prev => [...prev, task])
  }

  return (
    <div className="app-container">
      <h1 className="app-title">📝 Мои задачи</h1>

      {/* Форма добавления задачи */}
      <Form handleFormChange={handleFormChange} handleSubmit={handleSubmit} {...data} />

      {/* Кнопки фильтрации */}
      <div className="filter-buttons">
        <button className="btn btn-filter active">
          Все
        </button>
        <button className="btn btn-filter">
          Активные
        </button>
        <button className="btn btn-filter">
          Завершённые
        </button>
      </div>

      {/* Список задач */}
      <ul className="todo-list">

      </ul>
    </div>
  )
}
