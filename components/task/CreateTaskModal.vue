<template>
  <div class="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
    <div class="bg-white rounded-2xl shadow p-6 w-96">
      <h2 class="text-lg font-semibold mb-4">Create New Task</h2>
      <form @submit.prevent="createTask">
        <div class="mb-3">
          <label class="text-sm font-medium">Title</label>
          <input v-model="title" type="text" class="w-full border rounded-md p-2 mt-1" required />
        </div>
        <div class="mb-3">
          <label class="text-sm font-medium">Description</label>
          <input v-model="description" type="text" class="w-full border rounded-md p-2 mt-1" required />
        </div>
        <div class="mb-3">
          <label class="text-sm font-medium">Category</label>
          <select v-model="category" class="w-full border rounded-md p-2 mt-1">
            <option>Work</option>
            <option>Personal</option>
            <option>Urgent</option>
            <option>Other</option>
          </select>
        </div>
        <div class="mb-3">
          <label class="text-sm font-medium">Due Date</label>
          <input v-model="dueDate" type="date" class="w-full border rounded-md p-2 mt-1" />
        </div>
        <div class="flex justify-end gap-2 mt-4">
          <button type="button" @click="$emit('close')" class="px-4 py-2 rounded-md border">
            Cancel
          </button>
          <button type="submit" class="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">
            Create
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
// import { ref } from 'vue';
import { useTaskStore } from '~/stores/taskStore';
import TaskAPI from '~/apis/TaskAPI'

// const props = defineProps({ show: Boolean });
const emits = defineEmits(['close']);

const title = ref('');
const category = ref('Work');
const dueDate = ref('');
const description = ref('')

const store = useTaskStore();
const taskAPI = new TaskAPI()

async function createTask() {
  let task_data = { 
    title: title.value, 
    category: category.value.toLowerCase(), 
    due_date: dueDate.value, 
    description: description.value,
    completed: false,
    parent_id: ""
  }
  let new_task = await taskAPI.createNewTask(task_data)
  store.addTask(new_task)
  console.log(new_task)
  title.value = '';
  description.value = '';
  category.value = 'Work';
  dueDate.value = '';
  emits('close');
}
</script>