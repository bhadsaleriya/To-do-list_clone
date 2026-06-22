let inputfield = document.getElementById("inputfield");
let addbtn = document.getElementById("addbtn");
let listcontainer = document.getElementById("listcontainer");

let container = document.querySelector(".container");
let heading = document.querySelector(".heading");
let todoapp = document.querySelector(".todoapp");

<h3>RIYA</h3>

addbtn.addEventListener("click", function () {

    if (inputfield.value.trim() === "") {
        alert("Please enter a task");
    }
    else {

        let li = document.createElement("li");

        li.style.display = "flex";
        li.style.justifyContent = "space-between";
        li.style.alignItems = "center";
        li.style.width = "100%";
        li.style.backgroundColor = "#eef2ff";
        li.style.padding = "12px 20px";
        li.style.marginTop = "15px";
        li.style.borderRadius = "25px";
        li.style.boxSizing = "border-box";
        li.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)";

        let taskContainer = document.createElement("div");
        taskContainer.style.display = "flex";
        taskContainer.style.alignItems = "center";
        taskContainer.style.gap = "10px";

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";

        let taskText = document.createElement("span");
        taskText.textContent = inputfield.value;

        checkbox.addEventListener("change", function () {
            if (checkbox.checked) {
                taskText.style.textDecoration = "line-through";
                taskText.style.color = "gray";
            } else {
                taskText.style.textDecoration = "none";
                taskText.style.color = "black";
            }
        });

        taskContainer.appendChild(checkbox);
        taskContainer.appendChild(taskText);

        let removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";

        removeBtn.style.backgroundColor = "#ffebee";
        removeBtn.style.color = "#d32f2f";
        removeBtn.style.border = "none";
        removeBtn.style.borderRadius = "20px";
        removeBtn.style.padding = "10px 20px";
        removeBtn.style.cursor = "pointer";

        removeBtn.addEventListener("click", function () {
            li.remove();
        });

        li.appendChild(taskContainer);
        li.appendChild(removeBtn);

        listcontainer.appendChild(li);

        inputfield.value = "";
    }
});

document.body.style.display = "flex";
document.body.style.justifyContent = "center";
document.body.style.alignItems = "center";
document.body.style.height = "100vh";

container.style.width = "500px";
container.style.height = "400px";
container.style.backgroundColor = "#ffffff";
container.style.padding = "20px";
container.style.borderRadius = "15px";
container.style.border = "2px solid #6c63ff";
container.style.boxShadow =
    "0 20px 60px rgba(108, 99, 255, 0.3), 0 8px 20px rgba(0,0,0,0.1)";

heading.style.fontSize = "30px";
heading.style.marginTop = "20px";
heading.style.textAlign = "center";
heading.style.color = "#6c63ff";

todoapp.style.display = "flex";
todoapp.style.marginBottom = "20px";
todoapp.style.gap = "10px";

inputfield.style.width = "100%";
inputfield.style.height = "50px";
inputfield.style.border = "none";
inputfield.style.borderRadius = "25px";
inputfield.style.paddingLeft = "20px";
inputfield.style.backgroundColor = "#e3e5ee";
inputfield.style.fontSize = "18px";
inputfield.style.outline = "none";

addbtn.style.backgroundColor = "#6c63ff";
addbtn.style.color = "white";
addbtn.style.border = "none";
addbtn.style.borderRadius = "25px";
addbtn.style.padding = "10px 30px";
addbtn.style.cursor = "pointer";
addbtn.style.boxShadow = "0 5px 15px rgba(108, 99, 255, 0.3)";

listcontainer.style.listStyle = "none";
listcontainer.style.padding = "0";
listcontainer.style.width = "100%";