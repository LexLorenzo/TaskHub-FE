<template>
  <div class="bg-white">
    <!-- Header -->
    <div class="px-6 py-3 border-b border-gray-200">
      <h2 class="text-lg font-semibold text-gray-800">{{ computedTitle }}</h2>
    </div>

    <!-- Column labels -->
    <div class="px-6">
      <div
        class="grid grid-cols-12 py-4 text-xs font-semibold text-gray-500 border-b border-gray-100"
      >
        <div class="col-span-1"></div>
        <div class="col-span-4">Title</div>
        <div class="col-span-5">Description</div>
        <div class="col-span-2 text-right">Due Date</div>
      </div>

      <!-- Rows -->
      <div class="divide-y divide-gray-100">
        <div
          v-for="task in computedTasks"
          class="grid grid-cols-12 items-center py-4 hover:bg-gray-50 transition-colors"
        >
          <div class="col-span-1 flex items-center">
            <input
              type="checkbox"
              class="w-4 h-4 text-blue-500 border-gray-300 rounded focus:ring-blue-500 cursor-pointer accent-blue-400"
              v-model="task.completed"
              @change="() => changeCompletionStatus(task.id, task.completed)"
            />
          </div>
          <div class="col-span-4">
            <div class="text-sm font-medium text-gray-800 truncate cursor-pointer" @click="$emit('setTaskId', task.id)">
              {{ task.title }}
            </div>
          </div>
          <div class="col-span-5">
            <div class="text-sm text-gray-600 truncate">
              {{ task.description }}
            </div>
          </div>
          <div class="col-span-2 text-right">
            <div class="text-sm text-gray-800">{{ task.due_date }}</div>
          </div>
        </div>
        <div
          v-if="computedTasks.length === 0"
          class="py-10 text-center text-gray-400"
        >
          No tasks to display
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useTaskStore } from "~/stores/taskStore";
import TaskAPI from "~/apis/TaskAPI";

const props = defineProps({
  tasks: {
    type: Array,
    default: []
  },
  title: {
    type: String,
    required: true
  }
})

const computedTasks = computed(() => props.tasks);
const computedTitle = computed(() => props.title);

defineEmits(["setTaskId"]);

const store = useTaskStore();
// const activeTasks = computed(() => store.tasks.filter((t) => !t.completed));

const changeCompletionStatus = (taskId, taskStatus) => {
  store.changeCompletionStatus(taskId, taskStatus);
  new TaskAPI().updateTask(taskId, { completed: taskStatus });
};
</script>
