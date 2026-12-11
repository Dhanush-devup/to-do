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
     // All Projects section
    allprojects = Project("All projects", true);

    allprojects.todos.push(
        Todo(
            "Complete DSA assignment",
            "Solve the pending data structures problems.",
            "",
            "high"
        ),
        Todo(
            "Revise JavaScript concepts",
            "Review promises, async/await and array methods.",
            "",
            "medium"
        ),
        Todo(
            "Read lecture notes",
            "Go through today's class notes.",
            "",
            "low"
        ),
        Todo(
            "Update GitHub portfolio",
            "Push the latest project changes to GitHub.",
            "",
            "medium"
        ),
        Todo(
            "Prepare for upcoming assessment",
            "Revise important topics and practice questions.",
            "",
            "high"
        )
    );

    projectList.push(allprojects);

    // Sample project
    const websiteProject = Project("Website Development");

    websiteProject.todos.push(
        Todo(
            "Design homepage",
            "Create the initial layout and visual design.",
            "",
            "high"
        ),
        Todo(
            "Create responsive navbar",
            "Make the navigation work on mobile and desktop.",
            "",
            "medium"
        ),
        Todo(
            "Build projects section",
            "Display completed projects with descriptions.",
            "",
            "medium"
        ),
        Todo(
            "Add contact form",
            "Create a form for visitors to contact me.",
            "",
            "low"
        ),
        Todo(
            "Deploy website",
            "Deploy the completed website using Vercel.",
            "",
            "high"
        )
    );

    projectList.push(websiteProject);

    save();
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
