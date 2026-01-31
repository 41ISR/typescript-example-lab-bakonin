import type { ChangeEvent, FormEvent } from "react";
import type { ITaskForm } from "../App";

export interface ITaskFormProps extends ITaskForm {
    handleFormChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void
    handleSubmit: (e: FormEvent<HTMLFormElement>) => void
 }

export const Form = ({ title, handleFormChange, handleSubmit }: ITaskFormProps) => {
    return (
        <form onSubmit={handleSubmit} className="form">
            <div className="todo-form">
                <input onChange={handleFormChange} value={title} name="title" type="text" placeholder="New Task" />
                <button type="button" className="btn btn-add">
                    Добавить
                </button>
            </div>
        </form>
    )
}