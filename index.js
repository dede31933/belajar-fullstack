const mengiput = document.getElementById("input");
const tambahkan = document.getElementById("button");
const tambahTaks = document.getElementById("iniTask");

function laluTambahkan() {
  const taskText = mengiput.value.trim();
  if (taskText === "") return;

  const li = document.createElement("li");
  li.className = "flex justify-between items-center bg-gray-100 px-4 py-2 rounded-md shadow";

  const span = document.createElement("span");
  span.textContent = taskText;

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.className = "px-2 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500 mr-2";
  editBtn.onclick = () => editTask(span);

  const delBtn = document.createElement("button");
  delBtn.textContent = "Hapus";
  delBtn.className = "px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600";
  delBtn.onclick = () => deleteTask(li);

  const actions = document.createElement("div");
  actions.appendChild(editBtn);
  actions.appendChild(delBtn);

  li.appendChild(span);
  li.appendChild(actions);
  tambahTaks.appendChild(li);

  mengiput.value = "";
}

function editTask(span) {
  const newTask = prompt("Edit tugas:", span.textContent);
  if (newTask) span.textContent = newTask;
}

function deleteTask(li) {
  li.remove();
}

tambahkan.addEventListener("click", laluTambahkan);
