import { useState, type ChangeEvent, type FormEvent } from 'react'
import './App.css'
import { Form } from './components/TaskForm'
import { TaskButton } from './components/TaskButton'
import { TaskCard } from './components/TaskCard'


export interface ITask {
  id: number,
  title: string,
  status: boolean
}

export type TType = "all" | "active" | "noActive"
export interface ITaskForm extends Omit<ITask, "id" | "status"> { }

export const App = () => {
  const [data, setData] = useState<ITaskForm>({
    title: ""
  })

  const [tasks, setTasks] = useState<ITask[]>([])

  const [filterTasks, setFilterTasks] = useState(tasks)

  const [taskButton, setTaskButton] = useState<TType>("all")


  const handleFormChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target

    setData(prev => ({
      ...prev,
      [name]: value
    }))

  }




  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const task: ITask = {
      id: Date.now(),
      title: data.title,
      status: false
    }
    setTasks(prev => [...prev, task])
  }


  const handleDelete = (id: number) => {
    setTasks(prev => prev.filter((el) => el.id !== id))
    window.localStorage.clear()
  }

  const handleChange = (id: number) => {
    setTasks((req) => req.map((el) => el.id == id ? { ...el, status: !el.status } : el))
  }

  return (
    <div className="app-container">
      <h1 className="app-title">📝 Мои задачи</h1>

      {/* Форма добавления задачи */}
      <Form handleSubmit={handleSubmit} handleFormChange={handleFormChange} ITaskForm={data} />

      {/* Кнопки фильтрации */}
      <TaskButton taskButton={taskButton} setTaskButton={setTaskButton} />
      Количество задач: {filterTasks.length}

      {/* Список задач */}
      <ul className="todo-list">
        {filterTasks.map((el) => <TaskCard handleChange={handleChange} handleDelete={handleDelete} key={el.id} {...el} />)}
      </ul>
    </div>
  )
}
