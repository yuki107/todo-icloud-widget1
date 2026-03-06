let fm = FileManager.iCloud()

let path = fm.documentsDirectory()+"/todo-data.json"

if(!fm.fileExists(path)){

let w = new ListWidget()
w.addText("暂无任务")
Script.setWidget(w)
Script.complete()
return

}

let data = JSON.parse(fm.readString(path))

let today = new Date().toISOString().split("T")[0]

let tasks = data.filter(t=>!t.done && t.startDate===today)

let w = new ListWidget()

w.addText("📋 今日待办")

tasks.slice(0,5).forEach(t=>{

w.addText("• "+t.title)

})

Script.setWidget(w)
Script.complete()
