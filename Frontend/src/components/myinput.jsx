import { useState } from "react";

function MyInput({ label, placeholder, type ,handlechange}) {
    const [error, setError] = useState("");
    const emailTyped = (e) => {
        const value = e.target.value;
        settext(value);
        if (value.trim() === "") {
            setError("Email cannot be empty");
        } else {
            setError("");
        }
        handlechange && handlechange(e);
    };
    return (
        <>
            <label>{label}</label>
            <input placeholder={placeholder} type={type} onChange={(e) => emailTyped(e)} />
            {error &&<p style={{ color: "red" }}>{error}</p>}
        </>
    )
}
export default MyInput;