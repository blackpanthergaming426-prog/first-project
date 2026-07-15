import {useEffect, useState } from "react"


export  function Time2({color}) {
    const[time,setTime]=useState(0)
useEffect(()=>{
    setInterval(()=>{
setTime(new Date().toLocaleTimeString())
    },1000)
},[])
  return (
    <div>
      <h1 
      style={{
        color:color,backgroundColor:"black" ,width:"200px",padding:"10px"
              }}>{time}</h1>
        
    </div>
  )
}
