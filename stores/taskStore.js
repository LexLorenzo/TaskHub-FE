import { defineStore } from 'pinia'

export const useTaskStore = defineStore('task', () => {
  // State
  const currentTaskId = ref(null)
  const tasks = ref([])

  // Actions
  const setTaskId = (id) => {
    currentTaskId.value = id
  }

  const setTasks = (newTasks) => {
    tasks.value = newTasks
  }

  const addTask = (task) => {
    tasks.value.push({ ...task, completed: false })
  }

  const changeCompletionStatus = (taskId, taskStatus) => {
    tasks.value = tasks.value.map((task) => task.id === taskId ? { ...task, completed: taskStatus } : task)
  }

  const completeTask = (taskId) => {
    tasks.value = tasks.value.map((task) => task.id === taskId ? { ...task, completed: true } : task)
  }

  const unCompleteTask = (taskId) => {
    tasks.value = tasks.value.map((task) => task.id === taskId ? { ...task, completed: false } : task)
  }

  const updateTask = (taskId, taskData) => {
    tasks.value = tasks.value.map((task) => task.id === taskId ? { ...task, ...taskData } : task)
  }

  return {
    currentTaskId,
    tasks,
    setTaskId,
    setTasks,
    addTask,
    completeTask,
    unCompleteTask,
    updateTask,
    changeCompletionStatus,
  }
})