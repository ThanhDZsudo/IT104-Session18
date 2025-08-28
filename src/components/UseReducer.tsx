import React, { useReducer } from 'react'

export default function UseReducer() {
    const initialState = {
        count: 0,
    };
    const countReducer = (state: any, action: any) => { 
        console.log("action",action);
        if (action.type=="INCREASE") {
            return {count: state.count+action.payload}
        } else if (){

        }
    };
    const [state, dispatch] = useReducer
    return (
        <div>
            <h1>UseReducer</h1>
            <button>tăng</button>
            <button>giảm</button>
        </div>
    )
}
