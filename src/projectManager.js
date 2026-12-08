//project.js  logic part of the prject ...
import {Todo , Project} from "./class.js";
import { add_project,allprojects,projectList,save } from "./index.js";
import {  displayProjects } from "./projectForm.js";
import { todo } from "./todo_display.js";



let selectedProject = null;   // null = "All projects"

export function getSelected() {
  return selectedProject;
}

export function setSelected(id) {
  selectedProject = id;
}

export function project_list_manager(){
    function rename(id,name){
        for (let project of projectList){
            if (project.id==id){
                project.name = name;
            }
        }
        save();
    }
    function delProject(id){
        for (let project of projectList){
            if (project.id==id){
                const index = projectList.findIndex(project => project.id === id);

                if (index !== -1) {
                    projectList.splice(index, 1);
                }

                if (id === getSelected()){
                setSelected(allprojects.id);
                todo().displayTodo(projectList.find(p=>p.id===getSelected()));
                }
            }
        }
        save();
    }
    return {rename,delProject};
}
export function project_manager( ){
    function viewTodo(project){
        for (let task of project.todos){
            console.log(task);
        }
    }
    function delTask(project,taskId){
        for (let i=0;i < project.todos.length;i++){
            if (project.todos[i].id==taskId){
                project.todos.splice(i,1);
            }
        }
        save();
    }
    function addTask(project,task){
        project.todos.push(task);
        save();
    }
    function editTask (project , todoId , updates){
        const todo = project.todos.find(t => t.id===todoId);
        if (!todo) return ;

        for (const [key, value] of Object.entries(updates)) {
            const allowed = ["title", "description", "dueDate", "priority"];
            if (allowed.includes(key)) todo[key] = value ;
        }
        save();
    }
    function toggleComplete(project , todoId){
        const todo = project.todos.find(t=>t.id===todoId);
        if (!todo) return ;

        todo.completed = !todo.completed;
        save();
    }
    return {viewTodo,delTask,addTask,editTask,toggleComplete};
}
