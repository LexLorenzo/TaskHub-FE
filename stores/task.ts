import { defineStore } from 'pinia'
import type { Task } from '~/types/task'

export const useTaskStore = defineStore('task', () => {
  // State
  const currentTaskId = ref<number | null>(null)
  const tasks = ref<Task[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  // Getters
  const currentTask = computed(() => {
    if (!currentTaskId.value) return null
    return tasks.value.find(task => task.id === currentTaskId.value) || null
  })

  const completedTasks = computed(() => {
    return tasks.value.filter(task => task.completed)
  })

  const pendingTasks = computed(() => {
    return tasks.value.filter(task => !task.completed)
  })

  const tasksByStatus = computed(() => {
    return (status: string) => {
      return tasks.value.filter(task => task.status === status)
    }
  })

  const tasksByPriority = computed(() => {
    return (priority: string) => {
      return tasks.value.filter(task => task.priority === priority)
    }
  })

  // Actions
  const setTaskId = (id: number | null) => {
    currentTaskId.value = id
  }

  const setTasks = (newTasks: Task[]) => {
    tasks.value = newTasks
  }

  const addTask = (task: Task) => {
    tasks.value.push({ ...task, completed: false })
  }

  const removeTask = (taskId: number) => {
    tasks.value = tasks.value.filter(task => task.id !== taskId)
  }

  const changeCompletionStatus = (taskId: number, taskStatus: boolean) => {
    tasks.value = tasks.value.map((task) => 
      task.id === taskId ? { ...task, completed: taskStatus } : task
    )
  }

  const completeTask = (taskId: number) => {
    tasks.value = tasks.value.map((task) => 
      task.id === taskId ? { ...task, completed: true, status: 'completed' } : task
    )
  }

  const unCompleteTask = (taskId: number) => {
    tasks.value = tasks.value.map((task) => 
      task.id === taskId ? { ...task, completed: false, status: 'todo' } : task
    )
  }

  const updateTask = (taskId: number, taskData: Partial<Task>) => {
    tasks.value = tasks.value.map((task) => 
      task.id === taskId ? { ...task, ...taskData } : task
    )
  }

  const setLoading = (value: boolean) => {
    loading.value = value
  }

  const setError = (message: string | null) => {
    error.value = message
  }

  const clearError = () => {
    error.value = null
  }

  const reset = () => {
    currentTaskId.value = null
    tasks.value = []
    loading.value = false
    error.value = null
  }

  return {
    // State
    currentTaskId: readonly(currentTaskId),
    tasks: readonly(tasks),
    loading: readonly(loading),
    error: readonly(error),
    
    // Getters
    currentTask,
    completedTasks,
    pendingTasks,
    tasksByStatus,
    tasksByPriority,
    
    // Actions
    setTaskId,
    setTasks,
    addTask,
    removeTask,
    completeTask,
    unCompleteTask,
    updateTask,
    changeCompletionStatus,
    setLoading,
    setError,
    clearError,
    reset,
  }
})