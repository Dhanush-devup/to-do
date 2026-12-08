//index.js
import "./styles.css";
import { Project } from "./class.js";
import { listenProjectForm, displayProjects, modifyProjects } from "./projectForm.js";
import { setSelected } from "./projectManager.js";
import { todo } from "./todo_display.js";

export let projectList = [];
export let allprojects ;
let saved = localStorage.getItem("projects");
if (saved){
    try {
    projectList.push(...JSON.parse(saved));
  } catch {
    console.error("Saved data was corrupt, starting fresh");
  }
}
if (projectList.length == 0){
    projectList.push(Project("All projects", true));
}

allprojects = projectList.find(p => p.isAll);
setSelected(allprojects.id);



export function add_project(project){
    projectList.push(project);
    displayProjects();
    save();
}

listenProjectForm();
displayProjects();
modifyProjects();

const todoView = todo();
todoView.init();
todoView.displayTodo(allprojects);

export function save() {
    localStorage.setItem("projects",JSON.stringify(projectList));
}