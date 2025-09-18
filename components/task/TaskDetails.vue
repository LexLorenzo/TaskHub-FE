<template>
  <div class="w-80 bg-white shadow-lg border-l border-gray-200 flex flex-col">
    <!-- Task Header -->
    <div class="p-6 border-b border-gray-200">
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-xl font-bold text-gray-800">{{ title }}</h2>
        <button
          class="flex items-center gap-1 text-sm text-blue-500 hover:text-blue-600 transition-colors"
          @click="showEditTaskModal"
        >
          <Edit3 class="w-4 h-4" />
          Edit
        </button>
      </div>
      <p class="text-gray-600">{{ description }}</p>
    </div>

    <!-- Task Details -->
    <div class="p-6 space-y-4">
      <!-- Due Date -->
      <div>
        <h3 class="text-sm font-semibold text-gray-700 mb-1">Due Date</h3>
        <p class="text-gray-600">{{ dueDate }}</p>
      </div>

      <!-- Category -->
      <div>
        <h3 class="text-sm font-semibold text-gray-700 mb-1">Category</h3>
        <span
          class="inline-block px-3 py-1 text-sm font-medium bg-blue-100 text-blue-800 rounded-full"
        >
          {{ category }}
        </span>
      </div>

      <!-- Subtasks Section -->
      <div>
        <div class="flex items-center justify-between mb-3">
          <h3 class="text-sm font-semibold text-gray-700">Subtasks</h3>
          <button
            class="text-sm text-blue-500 hover:text-blue-600 transition-colors"
          >
            + Add Subtask
          </button>
        </div>

        <!-- Subtasks List -->
        <div class="space-y-2">
          <div class="flex items-center gap-3" v-for="subtask in subTasks">
            <input 
              type="checkbox" 
              class="w-4 h-4 text-blue-500 border-gray-300 rounded focus:ring-blue-500"
              v-model="subtask.completed"
            />
            <span class="text-gray-700">{{ subtask.title }}</span>
          </div>
        </div>
      </div>
    </div>
    <TaskUpdateTaskModal
      v-show="isEditTaskModalVisible"
      @close="closeEditTaskModal"
      :title="title"
      :category="category"
      :description="description"
      :dueDate="dueDate"
    />
  </div>
</template>

<script setup lang="ts">
import { TaskUpdateTaskModal } from "#components";
import { Edit3 } from "lucide-vue-next";
import TaskAPI from "~/apis/TaskAPI";
import { useTaskStore } from "~/stores/taskStore";

const taskAPI = new TaskAPI()

const taskDetails = ref(null);
const subTasks = ref(null)

const taskStore = useTaskStore();
const route = useRoute();
const identifier = computed(() => taskStore.currentTaskId ?? route.params.task);

const title = computed(() => taskDetails.value?.title ?? "");
const description = computed(() => taskDetails.value?.description ?? "");
const dueDate = computed(() => taskDetails.value?.due_date ?? "");
const category = computed(() => taskDetails.value?.category ?? "");

const isEditTaskModalVisible = ref(false);

const showEditTaskModal = () => {
  console.log("hello");
  isEditTaskModalVisible.value = true;
};
const closeEditTaskModal = () => {
  fetchTaskDetails();
  isEditTaskModalVisible.value = false;
};

const fetchTaskDetails = async () => {
  let id = identifier.value;

  if (!id) {
    console.warn("No task identifier provided.");
    return;
  }

  try {
    taskDetails.value = await taskAPI.getTask(id);
    subTasks.value = await taskAPI.getSubtasks(id);
  } catch (e) {
    console.error("Failed to fetch task:", e);
  }
};

watch(
  identifier,
  async () => {
    fetchTaskDetails();
  },
  { immediate: true }
);
</script>
