import React from "react"

function reducer(state, action) {
    if (action.type === "SET_VALUE") {
        return {
            ...state,
            value: action.payload
        }
    }
}

export default function InputText() {
    const [state, dispatch] = React.useReducer(reducer, { value: "" })
    const handleChange = (e) => dispatch({ type: "SET_VALUE", payload: e.target.value })

    return (
        <div>
            <h2>{state.value}</h2>
            <input type="text" value={state.value} onChange={handleChange} placeholder="Nhập thông tin..." />
        </div>
    )
}