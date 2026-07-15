// import { useState } from "react";
// import { StudentCard } from "./assets/component/StudentCard";
// import { Parent } from "./assets/component/parent";
// import { Form } from "./assets/component/form";
// import { GameDesign } from "./assets/ticTac-toe/gameDesign";
// import { My } from "./assets/sec-component/my";
// import { Skill } from "./assets/sec-component/Skill";
// import { CompTask } from "./assets/sec-component/CompTask";
// import { TaskArray } from "./assets/sec-component/TaskArray";
// import { Time } from "./assets/sec-component/time";
// import { Time2 } from "./assets/sec-component/time2";
// import NestedArray from "./assets/sec-component/NestedArray";
// import Styling from "./assets/component/Styling";
// import styled from"styled-components"
// import UserInput from "./assets/component/UserInput";
import {Routes,Route} from 'react-router-dom'
import Home from './assets/pages/Home';
import About from './assets/pages/About';
import Contact from './assets/pages/Contact';
import Heder from './assets/pages/Heder';
import NotFound from './assets/pages/NotFound';
import Product from './assets/pages/Product';
import Products from './assets/pages/Products';

function App() {
 
   // const [students, setStudents] = useState([
  //   { name: "waqar", course: "web dev python", age: 18 },
  //   { name: "hashir", course: "digital markiting", age: 19 },
  //   { name: "hamas", course: "cit", age: 17 },
  //   { name: "arsh", course: "web designing", age: 15 },
  //   { name: "zohaib", course: "web dev php", age: 16 }
  // ]);

  // const [totalLikes, setTotalLikes] = useState(0);

  // function addStudent(newStudent) {
  //   setStudents([...students, newStudent]);
  // }

  // function deleteStudent(index) {
  //   setStudents(students.filter((_, i) => i !== index));
  // }

  // function handleLike() {
  //   setTotalLikes((prev) => prev + 1);
  // }
// const[color,setColor]=useState("blue")
  return (
    <>
    {/* <Home/> */}
    <Heder/>
    <Products />
     <Routes>
    <Route  path='/' element={<Home/>}/>
    <Route  path='/About' element={<About/>}/>
    <Route  path='/Contact' element={<Contact/>}/>
    <Route  path='/Product/:id' element={<Product/>}/>
    <Route  path='/*' element={<NotFound/>}/>
  </Routes>
    
    
     {/* <Parent count={students.length} total={totalLikes} /> */}
    
       {/* FORM CONNECTED PROPERLY */}
       {/* <Form addStudent={addStudent} />
        
      //   <div className="d-flex flex-wrap gap-3 justify-content-between">
      //   {students.map((item, index) => (
      //     <StudentCard
      //     key={index}
      //     name={item.name}
      //     course={item.course}
      //     age={item.age}
      //     onDelete={() => deleteStudent(index)}
      //     onLike={handleLike}
      //     />
      //   ))}
      // </div> */}
    
      {/* <div className="basis-md">

</div>
<input type="text" className="bg-red-100 hover:bg-red-50"  /> */}
      {/* <UserInput  label="Username" type="text"/> */}
        
         {/* <div className="">
          <Styling />
          <header className="header">APP</header>
          </div> */}
      {/* <GameDesign/> */}
      {/* <NestedArray/> */}
      {/* <Time setColor={setColor}/> */}
{/* <Time2 color={color}/> */}
{/* <TaskArray/> */}
  {/* <Skill/> */}
  
          </>
  );
}

export default App;