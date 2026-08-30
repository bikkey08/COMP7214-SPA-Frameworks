<script setup>
import { ref, onMounted } from "vue";
import "./style.css";

const API_URL = "https://jsonplaceholder.typicode.com/todos?_limit=5";

const tasks = ref([]);
const newTaskText = ref("");
const loading = ref(true);

onMounted(() => {
  fetch(API_URL)
    .then((response) => response.json())
    .then((data) => {
      tasks.value = data;
      loading.value = false;
    })
    .catch((error) => {
      console.error(error);
      loading.value = false;
    });
});

function addTask() {
  if (newTaskText.value.trim() === "") return;

  tasks.value.push({
    id: Date.now(),
    title: newTaskText.value,
    completed: false,
  });

  newTaskText.value = "";
}

function toggleTask(task) {
  task.completed = !task.completed;
}

function deleteTask(id) {
  tasks.value = tasks.value.filter(task => task.id !== id);
}
</script>

<template>

<div class="container">

<h1>Vue.js SPA Task Board</h1>

<p class="subtitle">
REST API + Vue Reactive Example
</p>

<form @submit.prevent="addTask">

<input
v-model="newTaskText"
placeholder="Enter a task..."
autocomplete="off"
/>

<button>Add Task</button>

</form>

<h3 v-if="loading">
Loading tasks...
</h3>

<ul v-else>

<li
v-for="task in tasks"
:key="task.id"
:class="{completed:task.completed}"
>

<span @click="toggleTask(task)">
{{task.title}}
</span>

<button
class="deleteBtn"
@click="deleteTask(task.id)"
>
Delete
</button>

</li>

</ul>

<div class="info">

<h3>About this SPA</h3>

<p>

This Vue application retrieves data from the
JSONPlaceholder REST API using Fetch.
When the component is mounted,
the onMounted() lifecycle hook sends an HTTP GET request.
The returned JSON data is stored in a reactive ref(),
which automatically updates the webpage without reloading.

</p>

<p>

Users can add new tasks,
delete existing tasks,
and mark tasks as completed.
These updates occur instantly because Vue automatically
tracks changes to reactive variables.

</p>

</div>

</div>

</template>