export interface Task {
  id: string
  slug: string
  title: string
  description?: string
  completed: boolean
  category: 'work' | 'personal' | 'urgent' | 'other'
//   created_at?: string
//   updated_at?: string
  due_date?: Date
  parent_id: string
//   priority?: 'low' | 'medium' | 'high'
//   status?: 'todo' | 'in_progress' | 'completed'
}

export interface TaskFilters {
  query?: string
  status?: string
  priority?: string
  privacy?: string
  page?: number
  limit?: number
}

export interface SearchParams {
  query?: string
  page?: number
  limit?: number
  order?: 'asc' | 'desc'
  order_by?: string
}

export interface TaskListResponse {
  tasks: Task[]
  total: number
  page: number
  limit: number
  total_pages: number
}
