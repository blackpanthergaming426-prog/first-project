import { useState } from "react";

export function Form({ addStudent }) {
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [age, setAge] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    addStudent({
      name,
      course,
      age
    });

    setName("");
    setCourse("");
    setAge("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Name"
        value={name}
        required
        onChange={(e) => setName(e.target.value)}
      />

      <input
       required
        placeholder="Course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
      />

      <input
       required
        placeholder="Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <button type="submit">Add Student</button>
    </form>
  );
}