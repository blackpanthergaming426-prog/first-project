export  function TaskArray() {
    const mydata= [
        {
            name: "waqar",
            age: "18",
            class: "react",
            id: 1
        },
        {
            name: "Arsh",
            age: "17",
            class: "js",
            id: 2
        },
        {
            name: "zoahib",
            age: "16",
            class: "css",
            id: 3
        }
    ]
  return (
    <div>
      <table border="1" style={{padding:"20px"}}>
        <thead>
            <tr>
                <td>Name</td>
                <td>Age</td>
                <td>Class</td>
                <td>Id</td>
            </tr>
        </thead>
        <tbody >
            {mydata.map((item)=>
            <tr style={{padding:"2px"}}  key={item.id}>
                <td>{item.name}</td>
                <td>{item.age}</td>
                <td>{item.class}</td>
                <td>{item.id}</td>
            </tr>
            )}
        </tbody>
      </table>
    </div>
  )
}
