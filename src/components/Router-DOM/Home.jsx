import React from 'react'
import Navbar from './Navbar'
import { Outlet } from 'react-router-dom'
import { Link, NavLink } from 'react-router-dom'

const Home = () => {
  return (
    <div>
      <Navbar />
      <h1>Welcome, Home!</h1>
      <div className='child-pages'>
        <NavLink to={"new-trand"} className={({isActive}) => (isActive ? "active": "")}>Trending Products</NavLink>
        <Link to={'offers'}>Offers</Link>
      </div>
      <Outlet />
    </div>
  )
}

export default Home
