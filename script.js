const socket = io();

function register() {
    fetch("/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: 
            document.getElementById("name").value,
            email:
            document.getElementById("email").value,
            password:
            document.getElementById("password").value
        })
    })
    .then(res => res.json())
    .then(data => {
        alert(data.message);
        window.location="login.html";
    }); 
    
}
function login(){
    fetch("/login",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
           email:
           document.getElementById("loginEmail").value,
           password:
           document.getElementById("loginPassword").value
        })
    })
    .then(res=>res.json())
    .then(data=> {
     alert(data.message);
     if(data.success){
        window.location="dashboard.html";
     }
    });
}

function createProject() {
    fetch("/projects", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            projectName: document.getElementById("projectName").value
        })
    })
    .then(res => res.json())
    .then(data => alert(data.message));
}
socket.on("projectAdded",(project)=>{
    const li=document.createElement("li");
    li.innerText=project.projectName;
    document.getElementById("projectList").appendChild(li);
});

function createTask() {
    fetch("/tasks", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            taskName: document.getElementById("taskName").value,
            assignedTo: document.getElementById("assignedTo").value
        })
    })
    .then(res => res.json())
    .then(data => {
        alert(data.message);
    });
}
socket.on("taskAdded",(task)=>{
    const li=document.createElement("li");
    li.innerText=task.taskName+"->"+task.assignedTo;
    document.getElementById("taskList").appendChild(li);
});


function addComment() {
    fetch("/comments", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            comment: document.getElementById("comment").value
        })
    })
    .then(res => res.json())
    .then(data => alert(data.message));
}
socket.on("commentAdded",(comment)=> {
    const li =document.createElement("li");
    li.innerText=comment.comment;
    document.getElementById("commentList").appendChild(li);
});

socket.on("projectAdded",(project)=>{
    const li=document.createElement("li");
    li.innerText="New Project:"+
    project.projectName;
    document.getElementById("notification").appendChild(li);
});

    socket.on("taskAdded",(task)=>{
        const li=document.createElement("li");
        li.innerText="New Task:"+task.taskName;
        document.getElementById("notification").appendChild(li);
    });

    socket.on("commentAdded",(comment)=>{
      const li=document.createElement("li");
      li.innerText="New comment:"+comment.comment;
      document.getElementById("notification").appendChild(li);
    });

    
