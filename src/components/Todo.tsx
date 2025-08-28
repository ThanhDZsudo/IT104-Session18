import React, { useReducer } from 'react'

type Job = {
    id: number,
    name: string,
    completed: boolean
}

export default function Todo() {
    const initialJob = {
        job: [
            {
                id: 1,
                name: "học react hook",
                completed: true
            },
            {
                id: 2,
                name: "học python",
                completed: false
            }
        ]
    }
    const todoReducer = (state: any, action: any) => {
        return state
    }
    const [state, dispatch] = useReducer(todoReducer, initialJob);

    return (
        <div>
            <h1>Ứng dụng todo</h1>
            <input type="text" placeholder='Nhập tên công việc' />
            <button>Thêm công việc</button>
            <h2>Danh sách công việc</h2>
            {state.job.map((item: Job, index: number) => {
                return (
                    <li>
                        {item.name}
                        <button >Xóa</button>
                        <button >Sửa</button>
                    </li>
                );
            })}
        </div>
    )
}
