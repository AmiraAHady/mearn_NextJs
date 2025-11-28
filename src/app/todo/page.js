"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";

export default function TodoList() {
  const [alltodos, setAlltodos] = useState([]);

  useEffect(() => {
    fetch("/api/todos")
      .then((res) => {
        return res.json();
      })
      .then((todos) => {
        console.log(todos);
        setAlltodos(todos.data);
      });
  }, []);
  return (
    <>
      {alltodos.map((todo) => (
        <div key={todo._id}>

          <h2>{todo.title}</h2>
          <p>{todo.status}</p>
          <Link href={`/todo/${todo._id}`}>
          <button className="btn btn-success">See Details</button>
          </Link>
        </div>
      ))}
    </>
  );
}
