import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Task from './task'


const Product = () => {
const {id}=useParams()
console.log(Task[2]);

console.log(Task[id-1]);


    return (
    <div>
    {Task[id-1].name}

    </div>
  )
}

export default Product
