import { useState } from 'react'

const stateChange = () => {
    const [count, setCount] = useState(0);

    function handleClick(){
        setCount(count + 1);
    }

  return (
    <>
    <h1>{count}</h1>
    <button onClick={handleClick}>Increase Number</button>
    </>
  )
}

export default stateChange