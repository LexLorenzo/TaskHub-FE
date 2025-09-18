<template>
  <div
    class="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
  >
    <div class="bg-white rounded-2xl shadow p-6 w-96">
      <h2 class="text-lg font-semibold mb-4">Edit Task</h2>
      <form @submit.prevent="updateTask">
        <div class="mb-3">
          <label class="text-sm font-medium">Title</label>
          <input
            v-model="title"
            type="text"
            class="w-full border rounded-md p-2 mt-1"
            required
          />
        </div>
        <div class="mb-3">
          <label class="text-sm font-medium">Description</label>
          <input
            v-model="description"
            type="text"
            class="w-full border rounded-md p-2 mt-1"
            required
          />
        </div>
        <div class="mb-3">
          <label class="text-sm font-medium">Category</label>
          <select v-model="category" class="w-full border rounded-md p-2 mt-1">
            <option value="work">Work</option>
            <option value="personal">Personal</option>
            <option value="urgent">Urgent</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div class="mb-3">
          <label class="text-sm font-medium">Due Date</label>
          <input
            v-model="dueDateFormatted"
            type="date"
            class="w-full border rounded-md p-2 mt-1"
          />
        </div>
        <div class="flex justify-end gap-2 mt-4">
          <button
            type="button"
            @click="$emit('close')"
            class="px-4 py-2 rounded-md border"
          >
            Cancel
          </button>
          <button
            type="submit"
            class="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
          >
            Update
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
// import { ref } from 'vue';
import { useTaskStore } from "~/stores/taskStore";
import TaskAPI from "~/apis/TaskAPI";

// const props = defineProps({ show: Boolean });
const emits = defineEmits(["close"]);

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  dueDate: {
    type: String,
    required: true,
  },
});

const title = ref(props.title);
const category = ref(props.category);
const dueDate = ref(props.dueDate);
const description = ref(props.description);


const dueDateFormatted = computed({
  get() {
    // Strip time to get just 'YYYY-MM-DD'
    return dueDate.value ? dueDate.value.split('T')[0] : ''
  },
  set(val) {
    // Add T00:00:00 when user picks a date
    dueDate.value = val ? `${val}T00:00:00` : null
  }
});

const store = useTaskStore();
const taskAPI = new TaskAPI();

async function updateTask() {
  let task_data = {
    title: title.value,
    category: category.value.toLowerCase(),
    due_date: dueDate.value,
    description: description.value,
  };
  let new_task_data = await taskAPI.updateTask(store.currentTaskId, task_data);
  store.updateTask(new_task_data);
  console.log(new_task_data);
  emits("close");
}

watchEffect(() => {
  title.value = props.title;
  category.value = props.category;
  dueDate.value = props.dueDate;
  description.value = props.description;
});
</script>
