// we have to handle all the display , modification , deletion logic for the main part of the part which is todo .
// it starts with selecting the project .

import { Todo } from "./class.js";
import { projectList } from "./index.js";
import { getSelected, project_manager } from "./projectManager.js";

export function todo(){
    function displayTodoBtt(){

        const todo_btt= document.querySelector(".new_todo");
        todo_btt.innerHTML = `
                <button class="new_task_btt">New task</button>
            `;
        todo_btt.dataset.projectId = getSelected();
        listenTodoBtt();
    }

    function listenTodoBtt(){
        const todo_btt = document.querySelector(".new_task_btt");
        todo_btt.addEventListener("click",function (e){
            openDialog();
        })
    }

    function openDialog(){
        const todo_btt= document.querySelector(".new_todo");
        todo_btt.innerHTML = ""

        const dialog = document.querySelector(".new_task");
        const form = document.querySelector(".new_task_form");

        form.reset();
        dialog.showModal();
        listenNewTaskForm();
    }
    function listenNewTaskForm(){
        const form = document.querySelector(".new_task_form");
        form.addEventListener("submit",()=>
        {
            const data = Object.fromEntries(new FormData(form).entries());
            console.log('submit ,',data);
            
            let task = new Todo(data.title,data.description,data.duedate,data.priority);
            console.log('Task:: ,',task);
            (new project_manager()).addTask(projectList.find(p=>p.id===getSelected()),task);
            console.log(projectList.find(p=>p.id===getSelected()));
            displayTodo(projectList.find(p=>p.id===getSelected()));
            form.reset();
        })
    }

    function displayTodo(project){
        const todo_board = document.querySelector(".todo_list");
        todo_board.innerHTML = "";

        const project_name = document.createElement("h2");
        project_name.textContent = project.name;
        todo_board.append(project_name);
        if (project.todos.length == 0)  {
            const description = document.createElement("p");
            description.textContent = "No todos in this project ...";
            todo_board.append(description);
            return ;
        }

        for (let todo of project.todos ){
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
            completed.textContent  = todo.completed;
            div.append(title,description,duedate,priority,completed);
            todo_board.append(div);
        }
        displayTodoBtt();
    }
    
    return {displayTodo}
}