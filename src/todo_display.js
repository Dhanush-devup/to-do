// todo_display.js — DOM for the main area: the todo list, the New task button and the dialog

import { Todo } from "./class.js";
import { projectList } from "./index.js";
import { getSelected, project_manager } from "./projectManager.js";

export function todo(){
    const dialog = document.querySelector(".new_task");
    const form = document.querySelector(".new_task_form");

    // Call ONCE on page load. Every addEventListener call adds another listener,
    // so attaching inside openDialog() made each submit run 2, 3, 4... times.
    function init(){
        displayTodoBtt();
        listenNewTaskForm();
        listenCloseBtt();
    }

    function displayTodoBtt(){
        const todo_btt = document.querySelector(".new_todo");
        todo_btt.innerHTML = `<button class="new_task_btt">New task</button>`;
        todo_btt.querySelector(".new_task_btt").addEventListener("click", openDialog);
    }

    function openDialog(){
        form.reset();
        dialog.showModal();
    }

    function listenCloseBtt(){
        document.querySelector(".close_dialog").addEventListener("click", () => dialog.close());
    }

    function listenNewTaskForm(){
        // method="dialog" on the form closes the dialog for us after submit
        form.addEventListener("submit", () => {
            const data = Object.fromEntries(new FormData(form).entries());
            const project = projectList.find(p => p.id === getSelected());
            if (!project) return;

            const task = Todo(data.title, data.description, data.duedate, data.priority);
            project_manager().addTask(project, task);
            displayTodo(project);
        });
    }

    function displayTodo(project){
        const todo_board = document.querySelector(".todo_list");
        todo_board.innerHTML = "";

        const project_name = document.createElement("h2");
        project_name.textContent = project.name;
        todo_board.append(project_name);

        if (project.todos.length === 0){
            const empty = document.createElement("p");
            empty.textContent = "No todos in this project ...";
            todo_board.append(empty);
            return;
        }

        for (let todo of project.todos){
            const div = document.createElement("div");
            div.classList.add("todo_card");
            const title = document.createElement("h3");
            const description = document.createElement("p");
            description.classList.add("todo_description");
            const duedate = document.createElement("p");
            duedate.classList.add("todo_duedate");
            const priority = document.createElement("p");
            priority.classList.add("todo_priority");
            const completed = document.createElement("p");
            completed.classList.add("todo_complete_status");

            title.textContent = todo.title;
            description.textContent = todo.description;
            duedate.textContent = todo.dueDate;
            priority.textContent = todo.priority;
            completed.textContent = todo.completed;
            div.append(title, description, duedate, priority, completed);
            todo_board.append(div);
        }
    }

    return { init, displayTodo };
}