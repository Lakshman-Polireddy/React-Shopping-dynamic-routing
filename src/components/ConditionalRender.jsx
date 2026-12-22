import React, { useState } from 'react'
import "./ConditionalRender.css";

const ConditionalRender = () => {

    const [tab, setTab] = useState("Home");
    const navItems = ["Home", "About", "Contact"]

  return (
    <>
    <div>
      {/* <p>Conditional Rendering</p> */}
      <nav className='navBar'>
        <ul style={{display: "flex", gap:"10px"}}>
           {navItems.map((item, index) => {
            return (
                <li className={item === tab ? 'active': ""} style={{display: "flex", padding:"5px"}} onClick={() => setTab(item)} key={index}>{item}</li>
            )
           })}
        </ul>
      </nav>
      <p>{tab} Tab Active!</p>
    </div>
    </>
  )
}

export default ConditionalRender
