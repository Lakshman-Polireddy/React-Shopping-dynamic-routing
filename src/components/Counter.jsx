import { useState } from "react";

function Conuter(){

    const [count, setCount] = useState(0);

    const preventNegativeNumber = count && count !== 0 ? count - 1 : 0;

    return(
        <>
            <h1>Counter Component:</h1>
            <p>{count}</p>
            <button onClick={() => setCount(count + 1)}>+</button>
            <button onClick={() => setCount(preventNegativeNumber)}>-</button>
            <button onClick={() => setCount(0)}>Reset</button>
        </>
    )
}

export default  Conuter;