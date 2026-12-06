// we have to handle all the display , modification , deletion logic for the main part of the part which is todo .
// it starts with selecting the project .

import { getSelected } from "./projectManager";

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

    function displayTodo(){
        
    }
}