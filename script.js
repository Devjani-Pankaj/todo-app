const modal = document.getElementById("taskModal");
const openModal = document.getElementById("openModal");
const closeModal = document.getElementById("closeModal");

openModal.onclick = () => {
    modal.style.display = "block";
};

closeModal.onclick = () => {
    modal.style.display = "none";
};

window.onclick = (e) => {
    if(e.target == modal){
        modal.style.display = "none";
    }
};
const taskInput = document.getElementById("taskInput");
const priority = document.getElementById("priority");
const taskList = document.getElementById("taskList");

function addTask(){

    let task = taskInput.value.trim();

    if(task==""){
        alert("Enter a task");
        return;
    }

    let li = document.createElement("li");

    let left = document.createElement("div");
    left.classList.add("left");

    let check = document.createElement("input");
    check.type = "checkbox";

    let span = document.createElement("span");
    span.innerText = task;

    let priorityText = document.createElement("small");
    priorityText.innerText = "[" + priority.value + "]";

    if(priority.value=="High"){
        priorityText.classList.add("high");
    }
    else if(priority.value=="Medium"){
        priorityText.classList.add("medium");
    }
    else{
        priorityText.classList.add("low");
    }

    check.addEventListener("change",function(){
        span.classList.toggle("completed");
    });

    left.appendChild(check);
    left.appendChild(span);
    left.appendChild(priorityText);

    let del = document.createElement("button");
    del.innerText="Delete";
    del.classList.add("delete");

    del.onclick=function(){
        li.remove();
    }

    li.appendChild(left);
    li.appendChild(del);

    taskList.appendChild(li);

    taskInput.value="";
    modal.style.display = "none";
}
taskInput.value = "";
priority.selectedIndex = 0;

modal.style.display = "none";