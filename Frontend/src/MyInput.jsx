function MyInput({ label, type }) {
    const emailTyped = (e) => {
        console.log("Email Typed", e.target.value);
      }
    return <>
    <label>{label}</label>
      <input
        placeholder={label}
        type={type}
        onChange={(e) => emailTyped(e)}
      />
    </>
}

export default MyInput; 