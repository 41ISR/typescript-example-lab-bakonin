import type { ITask } from "../App"

interface ITaskFormProps extends ITask {
    handleDelete: (id: number) => void
    handleChange: (id: number) => void
}


export const TaskCard = ({ id, title, status, handleDelete, handleChange }: ITaskFormProps) => {


    return (
        // ? = then
        // : = else
        // пробел перед expense чтобы не было expenseexpense--necessary
        // <div onClick={() => handleDelete(id)} className={`task${status ? " expense--necessary" : ""}`}>
        //     <div>
        //         {title}
        //         <div className="category">{category}</div>
        //     </div>
        //     <div className="amount">{amount}</div>
        // </div>
        <li className="todo-item">
            <input checked={status} 
            onChange={() => handleChange(id)} 
            type="checkbox" 
            className="todo-checkbox"/>
            <span className="todo-text">
                {title}
            </span>
            <button onClick={() => handleDelete(id)} className="btn btn-delete">
                Удалить
            </button>
        </li>
    )
}