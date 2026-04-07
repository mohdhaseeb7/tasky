const inputBox = document.getElementById('input-box')
const submitBtn = document.getElementById('add-task-btn')
const taskListDisplay = document.getElementById('tasks-lists')
let tasks = JSON.parse(localStorage.getItem('tasks')) || []
renderTask()

submitBtn.addEventListener('click', () => {
    let newTask = {
        taskId: Date.now,
        taskname: inputBox.value.trim(),
        isCompleted: false
    }
    if (!newTask.taskname) return

    tasks.push(newTask)
    saveTasks()
    renderTask()
    inputBox.value=''
    inputBox.focus()
})

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks))
}

function renderTask() {
    taskListDisplay.innerHTML = ''
    if (tasks.length == 0) {
        taskListDisplay.innerHTML='Tasks not Found'
        return
    }

    tasks.forEach(t => {
        const li = document.createElement('li')
        const task = document.createElement('p')
        const deleteBtn = document.createElement('button')
        deleteBtn.innerText = 'Delete'
        task.innerText = t.taskname

        li.addEventListener('click', () => {
            li.classList.toggle('completed')
            const index = tasks.findIndex((task) => task.taskId == t.taskId)
            tasks[index].isCompleted = !tasks[index].isCompleted
            saveTasks()
        })
        deleteBtn.addEventListener('click', () => {
            li.remove()
            tasks = tasks.filter(task => task.taskId != t.taskId)
            saveTasks()
        })
        

        if (t.isCompleted) li.classList.add('completed')

        li.append(task, deleteBtn)
        taskListDisplay.append(li)

        inputBox.focus()
    });
}

