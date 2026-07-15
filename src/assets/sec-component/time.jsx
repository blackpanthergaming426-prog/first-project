import { useState } from "react"


export  function Time({setColor}) {
  
    

          
  return (
    <div>
      <select name="" id="" onChange={(e)=>setColor(e.target.value)}>
        <option value="blue">blue</option>
        <option value="red">red</option>
        <option value="green">blue</option>
      </select>

          </div>
  )
}