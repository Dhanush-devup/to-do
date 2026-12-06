// we have to handle all the display , modification , deletion logic for the main part of the part which is todo .
// it starts with selecting the project .

import { getSelected } from "./projectManager.js";

export function todo(id){
    function displayTodoBtt(){

        const todo_btt= document.querySelector(".new_todo");
        todo_btt.innerHTML = `
                <button class="new_task_btt">New task</button>
            `;
        todo_btt.dataset.projectId = id;
        listenTodoBtt(id);
    }

    function listenTodoBtt(){
        const todo_btt = document.querySelector(".new_todo");
        todo_btt.addEventListener("click",function (e){
            openDialog();
        })
    }

    function openDialog(){
        
    }

    function displayTodo(project){
        const todo_board = document.querySelector(".new_todo");
        todo_board.innerHTML = "";


        for (let todo of project.todos ){
            const div = document.createElement("div");
            const title = document.createElement("h2");
            const description = document.createElement("p");

            title.textContent = todo.title;
            description.textContent = todo.description;

            div.append(title,description);
            todo_board.append(div);
        }
    }
    
    return {displayTodo}
}