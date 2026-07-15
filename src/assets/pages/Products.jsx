import React from 'react'
import Task from './task'
   import { Link } from "react-router-dom";

export default function products() {
  return (
    <div>
   
{Task.map((item) => (
  <div key={item.id}>

    <Link to={`/product/${item.id}`}>{item.name}</Link>
  </div>
))}
    </div>
  )
}
