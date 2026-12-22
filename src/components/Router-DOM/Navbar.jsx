import React from 'react'
import "../../App.css"
import { Link , NavLink} from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='nav-container'>
      <ul className='nav-list'>
        <li className='nav-item'><NavLink to={"/"} className={({isActive}) => (isActive ? "active": "")}>Home</NavLink></li>
        <Link to={"/product"}><li className='nav-item'>Product</li></Link>
        <Link to="/about"><li className='nav-item'>About</li></Link>
        <Link to="/contact"><li className='nav-item'>Contact</li></Link>
      </ul>
    </div>
  )
}

export default Navbar
