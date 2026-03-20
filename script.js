let studentName = "Anaclet";
let courseName = "Frontend Development";
let year = 2026;

console.log("Welcome " + studentName + " to the " + courseName + " course.");
console.log("youre in" + year + "as" + studentName);

//DOM Manipulation
document.getElementById("changeText").addEventListener("click", function(){

    document.getElementById("heading").innerHTML =
    "JavaScript is controlling this page!";

});

//Part 3: Event Handling
document.getElementById("clickBtn").addEventListener("click", function(){

    document.getElementById("message").innerHTML =
    "You clicked the button!";

});

//Part 4: Simple Calculator
document.getElementById("calculate").addEventListener("click", function(){

    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    let addition = num1 + num2;
    let subtraction = num1 - num2;
    let multiplication = num1 * num2;
    let division = num1 / num2;

    document.getElementById("result").innerHTML =
    "Addition = " + addition + "<br>" +
    "Subtraction = " + subtraction + "<br>" +
    "Multiplication = " + multiplication + "<br>" +
    "Division = " + division;

});

//Part 5: To-Do List
document.getElementById("addTask").addEventListener("click", function(){

    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value;

    if(taskText === "") return;

    let li = document.createElement("li");
    li.innerHTML = taskText;

    // mark as completed
    li.addEventListener("click", function(){
        li.classList.toggle("completed");
    });

    // remove task
    li.addEventListener("dblclick", function(){
        li.remove();
    });

    document.getElementById("taskList").appendChild(li);

    taskInput.value = "";

});