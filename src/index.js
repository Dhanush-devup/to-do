//index.js
import "./styles.css";
import { Project ,Todo} from "./class.js";
import { listenProjectForm , displayProjects ,modifyProjects} from "./projectForm.js";
import { setSelected , project_manager } from "./projectManager.js";
import { todo } from "./todo_display.js";

export let projectList = [];
let allprojects = new Project("All projects",true);
projectList.push(allprojects);
setSelected(allprojects.id);


// TEMP test data — remove before commit
const pm = project_manager();
pm.addTask(allprojects, Todo("Update resume", "Add the freelance project", "2026-12-20", "low"));
pm.addTask(allprojects, Todo("A really long todo title to see how the card handles wrapping text", "", "2026-12-08", "high"));
pm.addTask(allprojects, Todo("Finish Odin todo list", "Blocks 3 to 7", "2026-12-06", "medium"));
console.log(projectList);


export function add_project(project){
    projectList.push(project);
    console.log(projectList);
    displayProjects();
}
listenProjectForm();
displayProjects();
modifyProjects();
todo().displayTodo(allprojects);

const dialog = document.querySelector("#hello");
// dialog.showModal();
