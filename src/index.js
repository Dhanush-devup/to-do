//index.js
import "./styles.css";
import { Project ,Todo} from "./class.js";
import { listenProjectForm , displayProjects ,modifyProjects} from "./projectForm.js";
import { setSelected } from "./projectManager.js";

export let projectList = [];
let allprojects = new Project("All projects",true);
projectList.push(allprojects);
setSelected(allprojects.id);



export function add_project(project){
    projectList.push(project);
    console.log(projectList);
    displayProjects();
}
listenProjectForm();
displayProjects();
modifyProjects();

const dialog = document.querySelector("#hello");
// dialog.showModal();
