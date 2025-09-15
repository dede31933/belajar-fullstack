const AddInput = document.getElementById("input");
const Button = document.getElementById("button");
const Addtask = document.getElementById("Task");

function SaveTaks(){
  const tasks = []
  document.querySelectorAll("li span").forEach((span) =>{
    tasks.push(span.textContent)
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function LoadTaks(){
  const saved = localStorage.getItem("tasks");
  if(saved){
    const tasks = JSON.parse(saved);
    tasks.forEach((task) =>{
      addToTaxs(task)
    });
  }
}
function AddThen(){
 const taskTexs = AddInput.value.trim();
 if(taskTexs === "") return;
  addToTaxs(taskTexs);
  SaveTaks();
  AddInput.value = "";
}

function addToTaxs(taskText) {
  const li = document.createElement("li");
  li.className = "flex justify-between items-center bg-gray-100 px-4 py-2 rounded-md shadow";

  const span = document.createElement("span");
  span.textContent = taskText;

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.className = "px-2 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500 mr-2";
  editBtn.onclick = () =>{
    editTask(span);
    SaveTaks();
  }
 
  const delBtn = document.createElement("button");
  delBtn.textContent = "Hapus";
  delBtn.className = "px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600";
  delBtn.onclick = () =>{
    deleteTask(li);
    SaveTaks();
  }

  const actions = document.createElement("div");
  actions.appendChild(editBtn);
  actions.appendChild(delBtn);

  li.appendChild(span);
  li.appendChild(actions);
  Addtask.appendChild(li);
}

function editTask(span){
  const newTask = prompt("edit:", span.textContent);
  if(newTask !== null){
    const trimmed =newTask.trim();
    if(trimmed !== "") span.textContent = trimmed
  }
}

function deleteTask(li) {
  li.remove();
  SaveTaks();
}

Button.addEventListener("click", AddThen);
AddInput.addEventListener("keydown", (e) => { 
  if (e.key === "Enter") AddThen(); 
});
window.addEventListener("load", LoadTaks);