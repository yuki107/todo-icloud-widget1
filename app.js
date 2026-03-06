const ICLOUD_FILE = "todo-data.json"

let tasks = JSON.parse(localStorage.getItem("tasks") || "[]")

function save(){

localStorage.setItem("tasks",JSON.stringify(tasks))

uploadToIcloud()

render()

}

function addTask(){

const title = document.getElementById("title").value

const task = {

id: Date.now(),
title,
startDate: document.getElementById("startDate").value,
endDate: document.getElementById("endDate").value,
repeat: document.getElementById("repeat").value,
done:false

}

tasks.push(task)

save()

}

function todayTasks(){

const today = new Date().toISOString().split("T")[0]

return tasks.filter(t=>{

if(t.repeat==="daily") return true

return t.startDate===today

})

}

function render(){

const list = todayTasks()

const div = document.getElementById("today")

div.innerHTML = ""

list.forEach(t=>{

const el=document.createElement("div")

el.innerHTML = `

<input type="checkbox" ${t.done?"checked":""}
onclick="toggle(${t.id})">

${t.title}

`

div.appendChild(el)

})

}

function toggle(id){

tasks = tasks.map(t=>t.id===id ? {...t,done:!t.done}:t)

save()

}

async function uploadToIcloud(){

/*
真实项目中：
使用 iCloud Drive WebDAV
或 CloudKit API
*/

}

render()
