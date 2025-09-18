<template>
  <div class="flex-1 flex bg-white">
    <!-- Active Tasks Column -->
    <div class="flex-1 p-6 border-r border-gray-200">
      <h3 class="text-sm font-semibold text-gray-500 mb-4">Active</h3>
      <div class="space-y-3 max-h-full overflow-y-auto">
        <div
          v-for="task in activeTasks"
          :key="task.id"
          class="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg transition-colors"
        >
          <input
            type="checkbox"
            class="w-4 h-4 text-blue-500 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
            v-model="task.completed"
            @change="() => completeTask(task.id)"
          />
          <!-- <NuxtLink
            :to="`/tasks/${task.slug}`"
            @click="() => setTaskId(task.id)"
            class="flex-1 text-gray-700 hover:text-blue-600 transition-colors"
          >
            {{ task.title || "Title" }}
          </NuxtLink> -->
          <div
            @click="$emit('setTaskId', task.id)"
            class="flex-1 text-gray-700 hover:text-blue-600 transition-colors cursor-pointer"
          >
            {{ task.title || "Title" }}
          </div>
        </div>

        <div v-if="activeTasks.length === 0" class="space-y-3">
          <div class="text-gray-400">No active tasks</div>
        </div>
      </div>
    </div>

    <!-- Completed Tasks Column -->
    <div class="flex-1 p-6">
      <h3 class="text-sm font-semibold text-gray-500 mb-4">Completed</h3>
      <div class="space-y-3 max-h-full overflow-y-auto">
        <div
          v-for="task in completedTasks"
          :key="task.id"
          class="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg transition-colors"
        >
          <input
            type="checkbox"
            checked
            class="w-4 h-4 accent-gray-400 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
            @change="() => unCompleteTask(task.id)"
          />
          <div
            @click="$emit('setTaskId', task.id)"
            class="flex-1 text-gray-700 hover:text-blue-600 transition-colors cursor-pointer"
          >
            {{ task.title || "Title" }}
          </div>
        </div>

        <div v-if="completedTasks.length === 0" class="space-y-3">
          <div class="text-gray-400">No active tasks</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import useTaskStore from "~/stores/taskStore";
import TaskAPI from "~/apis/TaskAPI";

const props = defineProps({
  tasks: {
    type: Array,
    required: true,
  },
});

defineEmits(["setTaskId"]);

const store = useTaskStore();
const activeTasks = computed(() => store.tasks.filter((t) => !t.completed));
const completedTasks = computed(() => store.tasks.filter((t) => t.completed));

const completeTask = (taskId) => {
  store.completeTask(taskId);
  new TaskAPI().updateTask(taskId, { completed: true });
};

const unCompleteTask = (taskId) => {
  store.unCompleteTask(taskId);
  new TaskAPI().updateTask(taskId, { completed: false });
};
</script>
