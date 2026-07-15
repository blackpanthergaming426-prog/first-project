import { useState } from "react"


export  function My() {
    const [hide,setHide]=useState(0)
    const hidden=()=>{
      setHide(hide+1)
        
    }
  return (
    
    <div>

       {hide==0?
<>
         <h1>hide or show</h1>
      <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Hic, quasi repellat! Excepturi cumque obcaecati, impedit est, placeat qui non ratione repellendus sequi provident repellat! Ullam similique quos itaque odit repellendus!</p> 
<p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Hic, quasi repellat! Excepturi cumque obcaecati, impedit est, placeat qui non ratione repellendus sequi provident repellat! Ullam similique quos itaque odit repellendus!</p> 
</>: hide==1 ? <h1>second-condition</h1>: hide==2?<h2>third-condition</h2>:hide==3?<h3>fourth-condition</h3>:null
}
    <button onClick={hidden}>value:{hide}</button>
    </div>
  )
}
