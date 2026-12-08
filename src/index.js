//index.js
import "./styles.css";
import { Project } from "./class.js";
import { listenProjectForm, displayProjects, modifyProjects } from "./projectForm.js";
import { setSelected } from "./projectManager.js";
import { todo } from "./todo_display.js";

export let projectList = [];
export let allprojects = Project("All projects", true);
projectList.push(allprojects);
setSelected(allprojects.id);

export function add_project(project){
    projectList.push(project);
    displayProjects();
}

listenProjectForm();
displayProjects();
modifyProjects();

const todoView = todo();
todoView.init();
todoView.displayTodo(allprojects);