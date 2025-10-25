import { Component } from "react";
import { TaskListContainer } from "./TaskList.styled";

class TaskList extends Component {

  state = {
    tasks: [
      { id: 1, title: 'Помити посуд'},
      { id: 2, title: 'Попилососити'},
      { id: 3, title: 'Викинути сміття'},
    ]
  }

  handleDelete = (id) => {
    this.setState((prevState) => ({
      tasks: prevState.tasks.filter(task => task.id !== id)
    }));
  }

  addTastk = (title) => {
    const newTask = {
      id: Date.now(),
        title: title
    };
    this.setState((prevState) => ({
      tasks: [...prevState.tasks, newTask]
    }));
  }


  render() {
    const tasksRendered = this.state.tasks.map(task => (
      <li key={task.id}>
          <p>{task.title}</p>
          <button type="button" onClick={() => this.handleDelete(task.id)}>Видалити</button>
      </li>
    ));

    return (
        <TaskListContainer>
        <ul>
            {tasksRendered}
        </ul>
        <form action="" class="form">
        <input type="text" />
        <button type="submit" onClick={this.addTastk}>Додати</button>
        </form>
        </TaskListContainer>
        
    );
  }
}

export default TaskList;