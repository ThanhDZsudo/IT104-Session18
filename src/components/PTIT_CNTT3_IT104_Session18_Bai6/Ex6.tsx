import { useReducer } from "react";
const initValue = "Nam";
type ActionType = {
    type: "genderChange",
    payload: string
}
const reducer = (state: string, action: ActionType) => {
    switch (action.type) {
        case "genderChange":
            return action.payload
        default:
            return state
    }
}
export default function InputRadio() {
    const [value, dispatch] = useReducer(reducer, initValue);
    const genderOption = ["Nam", "Nữ", "Khác"];
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        dispatch({ type: "genderChange", payload: e.target.value })
    }
    return (
        <>
            {genderOption.map((gender) => (
                <div key={gender}>
                    <input type="radio" value={gender} onChange={handleChange} checked={value === gender} />
                    {gender}
                </div>
            ))}
            <p>Selected gender: {value}</p>
        </>
    );
}