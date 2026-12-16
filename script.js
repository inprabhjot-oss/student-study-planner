let tasks = JSON.parse(localStorage.getItem('studyTasks')) || [];
let currentFilter = 'All';

function save() {
  localStorage.setItem('studyTasks', JSON.stringify(tasks));
}

function addTask() {
  const title = document.getElementById('taskTitle').value.trim();
  const subject = document.getElementById('subject').value;
  const priority = document.getElementById('priority').value;
  const dueDate = document.getElementById('dueDate').value;

  if (!title || !dueDate) return alert('Enter both a task title and due date.');

  tasks.push({ id: Date.now(), title, subject, priority, dueDate, completed: false });
  save();
  document.getElementById('taskTitle').value = '';
  render();
}

function toggleTask(id) {
  tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
  save();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  save();
  render();
}

function setFilter(filter, btn) {
  currentFilter = filter;
  document.querySelectorAll('.filters button').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  render();
}

function render() {
  const list = document.getElementById('taskList');
  list.innerHTML = '';
  const today = new Date().toISOString().split('T')[0];

  const completedCount = tasks.filter(t => t.completed).length;
  const pct = tasks.length ? Math.round((completedCount / tasks.length) * 100) : 0;
  document.getElementById('statsText').innerText = `${completedCount} of ${tasks.length} Completed`;
  document.getElementById('percentText').innerText = `${pct}%`;
  document.getElementById('progressBar').style.width = `${pct}%`;

  const filtered = tasks.filter(t => {
    if (currentFilter === 'Pending') return !t.completed;
    if (currentFilter === 'Completed') return t.completed;
    return true;
  });

  filtered.forEach(t => {
    const isOverdue = !t.completed && t.dueDate < today;
    const li = document.createElement('li');
    li.className = `${t.completed ? 'done' : ''} ${t.priority === 'High' ? 'high' : ''}`;
    li.innerHTML = `
      <div class="task-info" onclick="toggleTask(${t.id})">
        <b>${t.title}</b> (${t.subject})
        <div class="meta ${isOverdue ? 'overdue' : ''}">
          Due: ${t.dueDate} ${isOverdue ? '• OVERDUE' : ''} • Click to ${t.completed ? 'undo' : 'complete'}
        </div>
      </div>
      <button class="del-btn" onclick="deleteTask(${t.id})">X</button>
    `;
    list.appendChild(li);
  });
}
render();