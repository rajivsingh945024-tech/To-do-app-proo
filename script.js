const input = document.getElementById('todo-input');

const addBtn = document.getElementById('add-btn');

const list = document.getElementById('todo-list');

const taskCount = document.getElementById('task-count');

const clearAllBtn = document.getElementById('clear-all');

const filterButtons = document.querySelectorAll('.filters button');

let todos = JSON.parse(localStorage.getItem('todos')) || [];

let currentFilter = "all";

function saveTodos() {

  localStorage.setItem('todos', JSON.stringify(todos));

}

function updateCount() {

  taskCount.textContent = `Total Tasks: ${todos.length}`;

}

function render() {

  list.innerHTML = "";

  let filtered = todos.filter(todo => {

    if (currentFilter === "completed") return todo.completed;

    if (currentFilter === "pending") return !todo.completed;

    return true;

  });

  if (filtered.length === 0) {

    list.innerHTML = "<p style='text-align:center'>No tasks yet ✨</p>";

    updateCount();

    return;

  }

  filtered.forEach(todo => {

    const li = document.createElement("li");

    const checkbox = document.createElement("input");

    checkbox.type = "checkbox";

    checkbox.checked = todo.completed;

    checkbox.onchange = () => {

      todo.completed = checkbox.checked;

      saveTodos();

      render();

    };

    const span = document.createElement("span");

    span.textContent = todo.text;

    if (todo.completed) span.classList.add("completed");

    span.ondblclick = () => {

      const edit = document.createElement("input");

      edit.value = todo.text;

      edit.onblur = () => {

        todo.text = edit.value.trim() || todo.text;

        saveTodos();

        render();

      };

      li.replaceChild(edit, span);

      edit.focus();

    };

    const delBtn = document.createElement("button");

    delBtn.textContent = "✖";

    delBtn.onclick = () => {

      li.classList.add("fade-out");

      setTimeout(() => {

        todos = todos.filter(t => t.id !== todo.id);

        saveTodos();

        render();

      }, 300);

    };

    li.append(checkbox, span, delBtn);

    list.appendChild(li);

  });

  updateCount();

}

function addTodo() {

  const text = input.value.trim();

  if (!text) return;

  todos.push({

    id: Date.now(),

    text,

    completed: false

  });

  input.value = "";

  saveTodos();

  render();

}

input.oninput = () => {

  addBtn.disabled = !input.value.trim();

};

input.onkeydown = e => {

  if (e.key === "Enter") addTodo();

};

addBtn.onclick = addTodo;

clearAllBtn.onclick = () => {

  todos = [];

  saveTodos();

  render();

};

filterButtons.forEach(btn => {

  btn.onclick = () => {

    document.querySelector(".active").classList.remove("active");

    btn.classList.add("active");

    currentFilter = btn.dataset.filter;

    render();

  };

});

render();
// NIGHT MODE TOGGLE

const themeToggle = document.getElementById("theme-toggle");

// Check if user already has theme in localStorage

let isDark = localStorage.getItem("darkMode") === "true";

if (isDark) document.body.classList.add("dark");

// Update button text/icon

function updateThemeBtn() {

  themeToggle.textContent = document.body.classList.contains("dark") ? "🌙" : "☀️";

}

updateThemeBtn();

themeToggle.onclick = () => {

  document.body.classList.toggle("dark");

  localStorage.setItem("darkMode", document.body.classList.contains("dark"));

  updateThemeBtn();

};