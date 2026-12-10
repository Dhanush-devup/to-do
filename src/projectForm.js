//projectform.js dom part of the project

import { project_manager ,project_list_manager, setSelected, getSelected} from "./projectManager.js";
import { add_project,projectList } from "./index.js";
import { Project } from "./class.js";
import { todo } from "./todo_display.js";
import editIcon from "./icons/edit.svg";
import trashIcon from "./icons/trash.svg";
import allIcon from "./icons/all.svg";

const projectform = document.querySelector("#new_project_form");

export function listenProjectForm(){
    const cancel_btt = document.querySelector(".cancel_add");
    cancel_btt.addEventListener('click',function (){
        projectform.reset();
    })
    projectform.addEventListener('submit',function(e){
    e.preventDefault();
    console.log("form sybmission  registered");
    const formdata = new FormData(projectform);

    const projectName = formdata.get('project_name');

    if (projectName){

    const newproject = new Project(projectName);

    add_project(newproject);
    projectform.reset();
    }
})
}

export function displayProjects(){
    const project_dashboard = document.querySelector(".project");
    project_dashboard.innerHTML = '';
    for (let project of projectList ){
        // console.log("this is a project....");
        const div = document.createElement("div");
        div.classList.add("project_ele");
        if (project.id === getSelected()) {
            div.classList.add("selected");
        }
        div.dataset.projectId = project.id;
        div.dataset.name = project.name;
        if (project.isAll) {
            const img = document.createElement("img");
            img.src = allIcon;
            img.alt = "";
            img.classList.add("project_icon");
            div.prepend(img);
        }
        const p = document.createElement("p");
        p.textContent = project.name;
        p.classList.add("project_name");
        // p.classList.add("project_ele");
        div.append(p);
        if (project.isAll==false){
        const edit_btt = document.createElement("button");
        const edit_img = document.createElement("img");
        edit_img.src = editIcon;
        edit_img.alt = "";
        edit_btt.append(edit_img);
        edit_btt.setAttribute("aria-label", "Edit project");
        edit_btt.className = 'btt edit_project';
        edit_btt.dataset.projectId = project.id;

        const del_btt = document.createElement("button");
        const del_img = document.createElement("img");
        del_img.src = trashIcon;
        del_img.alt = "";
        del_btt.append(del_img);
        del_btt.setAttribute("aria-label", "Edit project");
        del_btt.className = "btt del_project";
        del_btt.dataset.projectId = project.id;
        div.append(edit_btt,del_btt);
        }
        
        project_dashboard.append(div);
    }
}

export function modifyProjects(){
    const project_dashboard = document.querySelector(".project");

    project_dashboard.addEventListener('click',function(e){
        const project_ele = e.target.closest(".project_ele");
        if (!project_ele) return;
        if (e.target.closest(".rename_form")) return; 
        let project_name = project_ele.dataset.name;
        let project_id = project_ele.dataset.projectId;
        const projectListManager = project_list_manager();
        
        if (e.target.closest(".edit_project")){
            //rename the project
            console.log("rename selected...");
            
            //create a from dynamically 
            const new_div = document.createElement("div");
            project_ele.innerHTML = `
                <form class="rename_form">
                    <input type="text" name="project_name"  required>
                    <button type="submit">Save</button>
                    <button type="button" class="cancel_rename">Cancel</button>
                </form>
            `;
            const form = project_ele.querySelector(".rename_form");
            form.project_name.value = project_name;

            form.addEventListener("submit",function (e){
                e.preventDefault();
                const newname = form.project_name.value;

                projectListManager.rename(project_id,newname);

                displayProjects();
            })
            const cancel_btt = form.querySelector(".cancel_rename");
            cancel_btt.addEventListener("click",function (){
                displayProjects();
                
            })
        }
        else if (e.target.closest(".del_project")){
            //delete the project
            console.log("delete selected...")
            projectListManager.delProject(project_id);
            displayProjects();
        }
        else{ 
            //display or select the project
            //TODO

            setSelected(project_id);
            console.log("the project is selected...");
            let selected = getSelected() 
            console.log(selected);
            let todo_display = todo();
            todo_display.displayTodo(projectList.find(p=>p.id === selected));
            displayProjects();
        }
    })

}