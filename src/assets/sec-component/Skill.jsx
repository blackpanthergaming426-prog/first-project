import { useState } from "react";



function Skill(){
    const [name,Setname]=useState([])
    const handleSkill=(e)=>{
if(e.target.checked){
    Setname([...name,e.target.value])
}
else{
    Setname([...name.filter((item)=>item!=e.target.value)])
}


    }
    return(
        <div>
<h1>Your Skill</h1>
<input type="checkbox" onChange={handleSkill}  id="php" value="php" />
<label htmlFor="php">php</label>
<br />
<br />
<input type="checkbox" onChange={handleSkill}  id="java"  value="java"/>
<label htmlFor="java">java</label>
<br />
<br />
<input type="checkbox"onChange={handleSkill}  value="js" id="js" />
<label htmlFor="js">js</label>
<br />
<br />
<h1>{name.toString()}</h1>
        </div>
    )
}


export {Skill};