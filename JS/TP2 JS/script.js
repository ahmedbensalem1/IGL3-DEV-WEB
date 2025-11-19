console.log("Bienvenue dans l'application de gestion de tâches !");

let tasks = [];
const taskInput = document.getElementById('taskInput');
const addButton = document.getElementById('addButton');
const taskList = document.getElementById('taskList');
const searchInput = document.getElementById('searchInput');
const clearAllButton = document.getElementById('clearAllButton');
const totalTasksElement = document.getElementById('totalTasks');
const completedTasksElement = document.getElementById('completedTasks');
const pendingTasksElement = document.getElementById('pendingTasks');

function loadTasks() {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
        renderTasks();
        updateStats();
    }
}

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function createTask(text) {
    return {
        id: Date.now(),
        text: text,
        completed: false
    };
}

function ajouterTache() {
    const taskText = taskInput.value.trim();
    
    if (taskText === '') {
        alert('Veuillez entrer une tâche !');
        return;
    }
    
    const newTask = createTask(taskText);
    tasks.push(newTask);
    saveTasks();
    renderTasks();
    updateStats();
    taskInput.value = '';
    taskInput.focus();
}

function supprimerTache(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
    updateStats();
}

function terminerTache(id) {
    const task = tasks.find(task => task.id === id);
    
    if (task) {
        task.completed = !task.completed;
        saveTasks();
        renderTasks();
        updateStats();
    }
}

function renderTasks(filteredTasks = null) {
    const tasksToRender = filteredTasks || tasks;
    
    taskList.innerHTML = '';
    
    if (tasksToRender.length === 0) {
        const emptyMessage = document.createElement('li');
        emptyMessage.className = 'empty-message';
        emptyMessage.textContent = filteredTasks ? 'Aucune tâche ne correspond à votre recherche' : 'Aucune tâche pour le moment';
        taskList.appendChild(emptyMessage);
        return;
    }
    
    tasksToRender.forEach(task => {
        const taskItem = document.createElement('li');
        taskItem.className = 'task-item';
        if (task.completed) {
            taskItem.classList.add('completed');
        }
        
        const taskText = document.createElement('span');
        taskText.className = 'task-text';
        if (task.completed) {
            taskText.classList.add('completed');
        }
        taskText.textContent = task.text;
        
        const taskActions = document.createElement('div');
        taskActions.className = 'task-actions';
        
        const completeButton = document.createElement('button');
        completeButton.className = 'btn btn-complete';
        completeButton.textContent = task.completed ? 'Annuler' : 'Terminer';
        completeButton.addEventListener('click', () => terminerTache(task.id));
        
        const deleteButton = document.createElement('button');
        deleteButton.className = 'btn btn-delete';
        deleteButton.textContent = 'Supprimer';
        deleteButton.addEventListener('click', () => supprimerTache(task.id));
        
        taskActions.appendChild(completeButton);
        taskActions.appendChild(deleteButton);
        
        taskItem.appendChild(taskText);
        taskItem.appendChild(taskActions);
        
        taskList.appendChild(taskItem);
    });
}

function updateStats() {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.completed).length;
    const pendingTasks = totalTasks - completedTasks;
    
    totalTasksElement.textContent = totalTasks;
    completedTasksElement.textContent = completedTasks;
    pendingTasksElement.textContent = pendingTasks;
}

function filterTasks() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        renderTasks();
    } else {
        const filteredTasks = tasks.filter(task => 
            task.text.toLowerCase().includes(searchTerm)
        );
        renderTasks(filteredTasks);
    }
}

addButton.addEventListener('click', ajouterTache);

taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        ajouterTache();
    }
});

searchInput.addEventListener('input', filterTasks);

clearAllButton.addEventListener('click', () => {
    if (tasks.length > 0 && confirm('Êtes-vous sûr de vouloir supprimer toutes les tâches ?')) {
        tasks = [];
        saveTasks();
        renderTasks();
        updateStats();
    }
});

document.addEventListener('DOMContentLoaded', loadTasks);