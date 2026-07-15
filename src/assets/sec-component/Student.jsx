

export default function Student({mystudent}) {
  return (
    mystudent.map((items)=> (

      <div>
      
      <ul>
     <li>{items.name}</li>
     <li>{items.age}</li>
     <li>{items.email}</li>
      </ul>
    </div>
    ))
  )
}
