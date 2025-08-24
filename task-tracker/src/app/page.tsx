"use client"

import { useState } from "react";
import Task from "./component/task";
import TaskService from "./service/taskService";

export default function Home() {

  const [tasks, setTasks] = useState(TaskService.getTasks()); 

  const toggleDone = (id: number) => {
    setTasks(prevTasks => {
      return prevTasks.map(task => {
        if (task.id === id) {
          const updatedTask = { ...task, done: task.done === 'Y' ? 'N' as 'N' : 'Y' as 'Y' };
          TaskService.updateTask(id, updatedTask);
          return updatedTask;
        }
        return task;
      });
    });
  }

  return (
    <>
      <div>
        <h1>Task Tracker!</h1>
        <p>Write your next task: </p>
        <form action="#">
          <input type="text" name="taskInput" id="taskInput" />
          <input type="submit" value="Add" />
        </form>
      </div>
      <div>
        {tasks.map(task => (
        <Task
         key={task.id}
         id={task.id}
         name={task.name}
         done={task.done}
         onToggle={() => toggleDone(task.id)}
        />
        ))}
      </div>
    </>
  );
}
