import React from 'react'
import { UserContext } from './UserContext'
import { useContext } from 'react'

const Username = () => {
const {name, count, increase} = useContext(UserContext)
  return (
    <>
        <h4>Username</h4>
        <p>User Name: {name}</p>
        <p>Count: {count}</p>
        <button onClick={increase}>+</button>
    </>
  )
}

export default Username
