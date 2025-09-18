<!-- <template>
    <h1>{{ taskDetails?.title }} Page</h1>
    <TaskDetails :task-id="taskDetails?.id" :task-name="taskDetails?.title"/>
</template> -->

<template>
    <div class="w-screen bg-white rounded-2xl p-6">
        <div class="flex items-center justify-between">
            <h2 class="text-lg font-semibold">{{ taskDetails?.title }}</h2>
            <button class="text-sm text-blue-500">Edit</button>
        </div>
        <div class="mt-4 text-sm space-y-1">
            <p v-if="taskDetails?.duedate "><span class="font-semibold">Due Date:</span> {{ taskDetails?.duedate }}</p>
            <span class="px-2 py-1 text-xs rounded-md bg-orange-100 text-orange-600">{{ taskDetails?.category }}</span>
        </div>
        <div class="mt-4">
            <h3 class="font-semibold mb-2">Task details</h3>
            <p class="text-sm text-gray-500">{{ taskDetails?.description }}</p>
        </div>
        <!-- <div class="mt-4">
            <h3 class="font-semibold mb-2">Subtasks</h3>
            <div class="flex items-center gap-2 py-1">
                <input type="checkbox" class="form-checkbox h-4 w-4 text-blue-500" />
                <span>Setup project structure</span>
            </div>
            <div class="flex items-center gap-2 py-1">
                <input type="checkbox" checked class="form-checkbox h-4 w-4 text-blue-500" />
                <span class="line-through text-gray-400">Implement UI components</span>
            </div>
            <div class="flex items-center gap-2 py-1">
                <input type="checkbox" checked class="form-checkbox h-4 w-4 text-blue-500" />
                <span class="line-through text-gray-400">Integrate with FastAPI</span>
            </div>
        </div> -->
    </div>
</template>

<script setup>
// import {tasks} from '@/constants'
import TaskAPI from '~/apis/TaskAPI'
import useTaskStore from '~/stores/taskStore'

const taskDetails = ref(null)

const taskStore = useTaskStore()
const route = useRoute()

const fetchTaskDetails = async () => {
    let identifier = taskStore.currentTaskId || route.params.task

    console.log(identifier)

    if (!identifier) {
        console.warn('No task identifier provided.')
        return
    }

    try {
        taskDetails.value = await new TaskAPI().getTask(identifier)
        console.log(taskDetails.value)
    } catch (e) {
        console.error('Failed to fetch task:', e)
    }
}

onMounted(fetchTaskDetails)
</script>