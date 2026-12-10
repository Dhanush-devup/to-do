// todo_display.js — DOM for the main area: the todo list, the New task button and the dialog
import { format, parseISO } from "date-fns";
import { Todo } from "./class.js";
import { projectList , save } from "./index.js";
import { getSelected, project_manager } from "./projectManager.js";
import editIcon from "./icons/edit.svg";
import trashIcon from "./icons/trash.svg";

let editingId = null;
export function todo(){
    const dialog = document.querySelector(".new_task");
    const form = document.querySelector(".new_task_form");

    // Call ONCE on page load. Every addEventListener call adds another listener,
    // so attaching inside openDialog() made each submit run 2, 3, 4... times.
    function init(){
        displayTodoBtt();
        listenNewTaskForm();
        listenCloseBtt();
        listenTodoList();
    }

    function displayTodoBtt(){
        const todo_btt = document.querySelector(".new_todo");
        todo_btt.innerHTML = `<button class="new_task_btt">New task</button>`;
        todo_btt.querySelector(".new_task_btt").addEventListener("click", openDialog);
    }

    function openDialog(){
        form.reset();
        dialog.showModal();
        editingId = null;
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

            if (!editingId){ // adding new task
            const task = Todo(data.title, data.description, data.duedate, data.priority);
            project_manager().addTask(project, task);
            }
            else { //editing the old task 
                //find todo 
                let todo_id = editingId;
                let todos = project.todos;
                let todo = todos.find(t=>t.id === todo_id);


                //apply all the new updated values whicah are titile descritopn due date prirorty 
                todo.title = data.title;
                todo.description = data.description;
                todo.dueDate = data.duedate;
                todo.priority = data.priority;
                save();
                editingId = null;
            }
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
            if (todo.completed) {
                div.classList.add("completed");
            }
            div.dataset.todo_id = todo.id;
            const title = document.createElement("h3");
            const description = document.createElement("p");

            description.classList.add("todo_description");
            const duedate = document.createElement("p");
            duedate.classList.add("todo_duedate");
            const priority = document.createElement("p");
            priority.classList.add("todo_priority");
            priority.classList.add(todo.priority);
            const completed = document.createElement("p");
            completed.classList.add("todo_complete_status");

            const text = document.createElement("div");
            text.classList.add("todo_text");


            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = todo.completed;
            checkbox.classList.add("checkbox");

            const edit_btt = document.createElement("button");
            edit_btt.classList.add("todo_edit_btt");


            const del_btt = document.createElement("button");
            del_btt.classList.add("todo_delete_btt");

            title.textContent = todo.title;
            description.textContent = todo.description;

            let date = todo.dueDate?  format(parseISO(todo.dueDate),"do MMM") : "No due date!";
            duedate.textContent = date;
            priority.textContent = todo.priority;
            completed.textContent = todo.completed;
            
            
            const edit_img = document.createElement("img");
            edit_img.src = editIcon;
            edit_img.alt = "";
            edit_btt.append(edit_img);
            edit_btt.setAttribute("aria-label", "Edit task");
            edit_btt.classList.add("btt");

            const del_img = document.createElement("img");
            del_img.src = trashIcon;
            del_img.alt = "";
            del_btt.append(del_img);
            del_btt.setAttribute("aria-label", "Delete task");
            del_btt.classList.add("btt");




            text.append(title,description);
            div.append(checkbox, text, priority, duedate, edit_btt, del_btt);
            todo_board.append(div);
        }
    }
    

    function listenTodoList(){
        const todo_list = document.querySelector(".todo_list");
        todo_list.addEventListener('click',function(e){
            let project = projectList.find(p=> p.id === getSelected());
            let item = e.target.closest(".todo_card");
            if (!item) return ;
            let todo_id = item.dataset.todo_id;
            if (e.target.closest('.todo_edit_btt')){
                editingId = todo_id;
                let todo = project.todos.find(t=>t.id===editingId);
                // fill the form 
                form.elements.title.value = todo.title;
                form.elements.description.value = todo.description;
                form.elements.duedate.value = todo.dueDate;
                form.elements.priority.value = todo.priority;


                //show modal
                dialog.showModal();

                
            }
            else if (e.target.closest('.todo_delete_btt')){
                project_manager().delTask(project,todo_id);
                displayTodo(project);
            }
            else if (e.target.classList.contains("checkbox")){
                project_manager().toggleComplete(project , todo_id);
                displayTodo(project);
                
            }
        })
    }

    
    return { init, displayTodo };
}