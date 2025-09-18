<template>
  <div class="flex h-full">
    <!-- Main Content Area -->
    <div class="flex-1 flex flex-col">
      <!-- Header Section -->
      <div class="bg-white border-b border-gray-200 px-6 py-4">
        <div class="flex items-center justify-between">
          <h1 class="text-2xl font-bold text-gray-800">My Tasks</h1>
        </div>
        
        <!-- Search and New Task Button -->
        <div class="flex items-center gap-4 mt-4">
          <div class="relative flex-1 max-w-md">
            <Search class="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search..." 
              class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button 
            @click="showNewTaskModal"
            class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors font-medium"
          >
            New Task
          </button>
        </div>
      </div>

      <!-- Task Lists -->
      <div class="flex-1 overflow-hidden">
        <!-- <TaskList :tasks="filtered_tasks" @setTaskId="setTaskId"/> -->
         <TaskList1 @setTaskId="setTaskId" :title="'Active Tasks'" :tasks="activeTasks"/>
      </div>

      <div class="flex-1 overflow-hidden">
        <!-- <TaskList :tasks="filtered_tasks" @setTaskId="setTaskId"/> -->
         <TaskList1 @setTaskId="setTaskId" :title="'Completed Tasks'" :tasks="completedTasks"/>
      </div>
    </div>

    <!-- Task Detail Panel -->
    <TaskDetails v-show="selectedTaskId"/>

    <!-- New Task Modal -->
    <TaskCreateTaskModal v-show="isNewTaskModalVisible" @close="closeNewTaskModal" />
  </div>
</template>

<script setup>
// import {tasks} from "@/constants.js"
import TaskAPI from "~/apis/TaskAPI"
import {useTaskStore} from '~/stores/taskStore'
import { Search } from 'lucide-vue-next'

const taskStore = useTaskStore()

const props = defineProps({
    category: {
        type: String,
        required: false,
        default: "All"
    }
})

// console.log(await new TaskAPI().getAllTasks())

const taskAPI = new TaskAPI()
const tasks = ref([])
const filtered_tasks = ref([])
const selectedTaskId = ref(false)

const activeTasks = computed(() => tasks.value.filter((t) => !t.completed));
const completedTasks = computed(() => tasks.value.filter((t) => t.completed));

const isNewTaskModalVisible = ref(false)

onMounted(async () => {
    tasks.value = await taskAPI.getAllTasks()
    taskStore.setTasks(tasks.value)
    filtered_tasks.value = tasks.value.filter(
        t => !props.category || props.category === "All" || t.category === props.category
    )
})

function setTaskId(taskId) {
    selectedTaskId.value = true
    taskStore.setTaskId(taskId)
    console.log("setting task id", taskId)
}

const showNewTaskModal = () => {
    console.log("hello")
    isNewTaskModalVisible.value = true
}
const closeNewTaskModal = () => {
    isNewTaskModalVisible.value = false
}
</script>