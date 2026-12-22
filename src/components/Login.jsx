import React, { useState } from 'react'

const Login = () => {

    const [name, setName] = useState(false);
    function onSubmit(event) {
        event.preventDefault();
        alert(`Form Submitted: Your Name: ${name}`)
    }

    return (
        <>
            <form onSubmit={onSubmit}>
                <input type='text' placeholder='Enter name here.' onChange={(e) => setName(e.target.value)} />
                <button type='submit'>Submit</button>
                {/* <p>{name}</p> */}
            </form>
        </>
    )
}

export default Login
