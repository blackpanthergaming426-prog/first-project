import React from 'react'
import {  NavLink } from 'react-router-dom'

export default function Heder() {
  return (
    <div>
      <NavLink to="/">Home</NavLink>
<NavLink to="/About">About</NavLink>
<NavLink to="/Contact">Contact</NavLink>
     <h4>zohaib nobri</h4>
    </div>
  )
}
