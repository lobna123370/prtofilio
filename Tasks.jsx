import { useState } from "react";

const initialTodos = [
  { id: 1, title: "gjcytjyj", details: "", iscomplet: false },
  { id: 2, title: "titletytyinput", details: "", iscomplet: false },
  { id: 3, title: "titleinput", details: "", iscomplet: false }
];

let nextId = 4;

export default function Tasks() {
  const [todos, settodos] = useState(initialTodos);
  const [titleinput, settitleinput] = useState("");

  function handleclick(e) {
    e.preventDefault();
    if (titleinput.trim() === "") return;

    const newtodo = {
      id: nextId++,
      title: titleinput,
      details: "",
      iscomplet: false
    };

    settodos([...todos, newtodo]);
    settitleinput("");
  }

  function handlecheck(id) {
    const updatedTodos = todos.map(todo =>
      todo.id === id ? { ...todo, iscomplet: true } : todo
    );
    settodos(updatedTodos);
  }

  return (
    <>
      <form onSubmit={handleclick}>
        <input
          value={titleinput}
          onChange={(e) => settitleinput(e.target.value)}
          type="text"
        />
        <button type="submit">add</button>
      </form>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span style={{ textDecoration: todo.iscomplet ? "line-through" : "none" }}>
              {todo.title}
            </span>
            <button onClick={() => handlecheck(todo.id)}>done</button>
            <button>edit</button>
            <button>delete</button>
          </li>
        ))}
      </ul>
    </>
  );
}
