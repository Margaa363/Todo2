"use client";

import { useState } from "react";
import { List } from "./list";

export const Input = () => {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  const addTodo = () => {
    if (text != "") {
      setTodos([
        {
          id: todos.length + 1,
          name: text,
          isCompleted: false,
        },
        ...todos,
      ]);
      setText("");
    }
  };
  const deleteTodo = (id) => {
    const saveTodo = todos.filter((todo) => {
      return todo.id != id;
    });
    setTodos(saveTodo);
  };
  return (
    <div>
      <input
        onChange={(event) => {
          setText(event.target.value);
        }}
        type="text"
        name=""
        id=""
        placeholder="Yu hiihiin be??"
        value={text}
      />
      <button onClick={addTodo}> ➕ Add task</button>
      <List todos={todos} deleteTodo={deleteTodo} />
    </div>
  );
};
