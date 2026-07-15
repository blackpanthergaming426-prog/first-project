import { useState } from "react"

export  function CompTask() {
    const [gender,setGender]=useState("female")
    const[city,setCity]=useState("Gujrawala")
  return (
    <div>
        <h1>Select your Gender</h1>
      <input type="radio" checked={gender=="male"} onChange={(e)=>setGender(e.target.value)} name="gender" id="male" value="male"/>
      <label htmlFor="male">Male</label>
      <input type="radio" checked={gender=="female"} onChange={(e)=>setGender(e.target.value)} name="gender" id="female"   value="female" />
      <label htmlFor="female">Female</label>
      <h3>Your Gender :{gender} </h3>

      <h1>Select Your City</h1>
      <select onChange={(e)=>setCity(e.target.value)} defaultValue={city} >
        <option value="Hyderabad">Hyderabad</option>
        <option value="Islamabad">Islamabad</option>
        <option value="Gujrawala">Gujrawala</option>
      </select>
      <h3>Your City : {city}</h3>
    </div>
  )
}
