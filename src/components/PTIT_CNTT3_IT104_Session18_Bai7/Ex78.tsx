import React, { useReducer, useRef, useEffect } from 'react';

const TaskManager = () => {
    type Task = {
        id: number;
        title: string;
    };

    type State = {
        tasks: Task[];
        nextId: number;
    };

    type Action =
        | { type: 'DELETE_TASK'; id: number }
        | { type: 'ADD_TASK'; title: string };

    const loadTasksFromLocalStorage = (): { tasks: Task[]; nextId: number } => {
        const savedTasks = localStorage.getItem('tasks');
        if (savedTasks) {
            const parsedTasks = JSON.parse(savedTasks);
            const maxId = Math.max(...parsedTasks.map((task: Task) => task.id), 0);
            return { tasks: parsedTasks, nextId: maxId + 1 };
        }
        return {
            tasks: [
                { id: 1, title: 'Quét nhà' },
                { id: 2, title: 'Giặt quần áo' },
                { id: 3, title: 'Code' },
            ],
            nextId: 4,
        };
    };

    const initialState: State = loadTasksFromLocalStorage();

    const reducer = (state: State, action: Action): State => {
        switch (action.type) {
            case 'ADD_TASK':
                const newState = {
                    ...state,
                    tasks: [...state.tasks, { id: state.nextId, title: action.title }],
                    nextId: state.nextId + 1,
                };
                localStorage.setItem('tasks', JSON.stringify(newState.tasks));
                return newState;
            case 'DELETE_TASK':
                const updatedState = {
                    ...state,
                    tasks: state.tasks.filter((task) => task.id !== action.id),
                };
                localStorage.setItem('tasks', JSON.stringify(updatedState.tasks));
                return updatedState;
            default:
                return state;
        }
    };

    const [state, dispatch] = useReducer(reducer, initialState);

    const inputRef = useRef<HTMLInputElement>(null);

    const handleDelete = (id: number) => {
        if (window.confirm('Bạn có chắc muốn xóa công việc này?')) {
            dispatch({ type: 'DELETE_TASK', id });
        }
    };

    const handleAddTask = () => {
        if (inputRef.current && inputRef.current.value.trim()) {
            dispatch({
                type: 'ADD_TASK',
                title: inputRef.current.value.trim(),
            });
            inputRef.current.value = '';
        }
    };

    return (
        <div>
            <input
                type="text"
                placeholder="Nhập tên công việc"
                ref={inputRef}
            />
            <button onClick={handleAddTask}>Thêm công việc</button>
            <ul>
                {state.tasks.map((task) => (
                    <li key={task.id}>
                        {task.title}
                        <button onClick={() => handleDelete(task.id)}>Xóa</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default TaskManager;