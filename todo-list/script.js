const todoForm = document.getElementById('todoForm');
const taskInput = document.getElementById('taskInput');
const dateInput = document.getElementById('dateInput');
const timeInput = document.getElementById('timeInput');
const searchInput = document.getElementById('searchInput');
const taskList = document.getElementById('taskList');
const alertModal = document.getElementById('alertModal');
const closeModal = document.getElementById('closeModal');
const okModalBtn = document.getElementById('okModalBtn');

function getTasksFromStorage() {
    return JSON.parse(localStorage.getItem('tasks')) || [];
}

function saveTasksToStorage(tasks) {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function getTodayString() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function formatDate(dateStr) {
    if (dateStr === getTodayString()) {
        return 'Today';
    }
    const [year, month, day] = dateStr.split('-');
    return `${day}/${month}/${year}`;
}

function formatTime(timeStr) {
    let [hours, minutes] = timeStr.split(':');
    let h = parseInt(hours, 10);
    const ampm = h >= 12 ? 'pm' : 'am';
    
    h = h % 12;
    if (h === 0) {
        h = 12;
    }

    const formattedHour = String(h).padStart(2, '0');
    return `${formattedHour}:${minutes} ${ampm}`;
}

function showAlert() {
    alertModal.style.display = 'flex';
}

function hideAlert() {
    alertModal.style.display = 'none';
}

function renderTaskSection(container, taskArray) {
    const groupedTasks = {};
    
    taskArray.forEach(task => {
        if (!groupedTasks[task.date]) {
            groupedTasks[task.date] = [];
        }
        groupedTasks[task.date].push(task);
    });

    Object.keys(groupedTasks).forEach(dateKey => {
        const dateHeading = document.createElement('h3');
        dateHeading.textContent = formatDate(dateKey);
        container.appendChild(dateHeading);

        groupedTasks[dateKey].forEach(item => {
            const taskDiv = document.createElement('div');
            taskDiv.className = 'task-item';
            taskDiv.innerHTML = `
                <div>${item.task} at <span class="task-time">${formatTime(item.time)}</span></div>
                <div>
                    <button class="edit-btn" data-id="${item.id}">Edit</button>
                    <button class="delete-btn" data-id="${item.id}">Delete</button>
                </div>
            `;
            container.appendChild(taskDiv);
        });
    });
}

function renderTasks() {
    taskList.innerHTML = '';
    const tasks = getTasksFromStorage();
    const query = searchInput.value.toLowerCase().trim();
    const todayStr = getTodayString();

    const filteredTasks = tasks.filter(task => 
        task.task.toLowerCase().includes(query)
    );

    if (filteredTasks.length === 0) {
        const emptyMsg = document.createElement('div');
        emptyMsg.className = 'empty-state';
        emptyMsg.textContent = 'No tasks found.';
        taskList.appendChild(emptyMsg);
        return;
    }

    const dueTasks = filteredTasks.filter(task => task.date <= todayStr);
    const upcomingTasks = filteredTasks.filter(task => task.date > todayStr);

    if (dueTasks.length > 0) {
        const dueHeading = document.createElement('h2');
        dueHeading.textContent = 'Due Tasks';
        taskList.appendChild(dueHeading);
        renderTaskSection(taskList, dueTasks);
    }

    if (upcomingTasks.length > 0) {
        const upcomingHeading = document.createElement('h2');
        upcomingHeading.textContent = 'Upcoming Tasks';
        taskList.appendChild(upcomingHeading);
        renderTaskSection(taskList, upcomingTasks);
    }
}

todoForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!taskInput.value.trim() || !dateInput.value || !timeInput.value) {
        showAlert();
        return;
    }

    const newTask = {
        id: Date.now(),
        task: taskInput.value.trim(),
        date: dateInput.value,
        time: timeInput.value
    };

    const tasks = getTasksFromStorage();
    tasks.push(newTask);
    saveTasksToStorage(tasks);

    todoForm.reset();
    renderTasks();
});

closeModal.addEventListener('click', hideAlert);
okModalBtn.addEventListener('click', hideAlert);

searchInput.addEventListener('input', renderTasks);

taskList.addEventListener('click', (event) => {
    const id = Number(event.target.dataset.id);
    let tasks = getTasksFromStorage();

    if (event.target.classList.contains('delete-btn')) {
        saveTasksToStorage(tasks.filter(t => t.id !== id));
        renderTasks();
    } 
    else if (event.target.classList.contains('edit-btn')) {
        const task = tasks.find(t => t.id === id);
        const taskDiv = event.target.closest('.task-item');
        taskDiv.innerHTML = `
            <input type="text" id="input-${id}" class="edit-input" value="${task.task}">
            <button class="save-btn" data-id="${id}">Save</button>
        `;
    } 
    else if (event.target.classList.contains('save-btn')) {
        const newText = document.getElementById(`input-${id}`).value.trim();
        if (newText !== '') {
            const task = tasks.find(t => t.id === id);
            task.task = newText;
            saveTasksToStorage(tasks);
        }
        renderTasks();
    }
});

renderTasks();