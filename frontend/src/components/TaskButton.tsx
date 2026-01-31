import type { Dispatch } from "react"
import type { TType } from "../App"

interface IButtonFilterProps {
    setTaskButton: Dispatch<React.SetStateAction<TType>>,
    taskButton: TType
}



const buttonName = {
    all: "все",
    active: "Активные",
    noActive: "Завершённые"
}
export const TaskButton = ({ taskButton, setTaskButton }: IButtonFilterProps) => {


    return (
        <div className="filter-buttons">
            {
                Object.entries(buttonName).map((el) =>
                    <button className={`btn btn-filter${taskButton === el[0] ? " active" : ""}`} onClick={() => setTaskButton(el[0] as TType)}>
                        {el[1]}
                    </button>
                )
            }

        </div>
    )
}

// const name = "Rover"

// const str1 = "name"
// const str2 = `${name}`
// const auth = `${name === "Rover" ? "Он" : "Не он"}`
