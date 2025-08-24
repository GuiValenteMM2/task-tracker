type Task = {
  id: number,
  name: string,
  done: 'Y' | 'N'
}

const TaskService = {

  taskList: [
    {id:0, name: "chama", done: 'Y'},
    {id:1, name: "tarefa", done: 'N'}
  ] as Task[],

  getTaskIndex(id: number) {
    const index = this.taskList.findIndex(task => task.id === id);
    return index;
  },

  addTask(newTask: Task) {
    this.taskList.push(newTask);
  },

  getTasks() {
    return this.taskList;
  },

  getTask(taskId: number): Task {
    const index = this.getTaskIndex(taskId);
    const task = this.taskList.filter(task => task.id === index)[0];
    return task;
  },

  removeTask(oldTaskId: number) {
    const index = this.getTaskIndex(oldTaskId);
    if (index !== -1) {
      this.taskList.splice(index, 1);
    }
  },

  updateTask(oldTaskId: number, newTask: Task) {
    const index = this.getTaskIndex(oldTaskId);
    if (index !== -1) {
      this.taskList.splice(index, 1, newTask);
    }
  },

  setTaskDone(done: 'Y' | 'N', taskId: number) {
    const index = this.getTaskIndex(taskId);
    if (index !== -1) {
      this.taskList.filter(task => task.id === index)[0].done = done;
    }
  }
}

export default TaskService;