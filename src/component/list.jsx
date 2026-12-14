"use client";
import { useState } from "react";
import { Numb } from "./numb";

export const List = ({ todos, deleteTodo }) => {
  const [box, setBox] = useState({ Numb });
  return (
    <div className="mt-[100px]">
      <button>All</button>
      <div className=" w-[340px] h-[140px] border-1">
        <Numb />
        {todos.map((todos) => {
          return (
            <div key={todos.id}>
              <p>{todos.name}</p>
            </div>
          );
        })}
        <button onClick={() => deleteTodo(todos.id)} className="text-6xl">
          x
        </button>
      </div>
    </div>
  );
};
