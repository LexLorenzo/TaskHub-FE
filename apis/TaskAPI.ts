import API from './API';

class TaskAPI extends API { 
  override getBaseURL() {
    return "http://127.0.0.1:8000/tasks";
  }

  async getAllTasks(currentPage = 1, perPage = 10) {
    try {
      const params = {
        offset: currentPage,
        limit: perPage,
      };
      const { data } = await this._axios.get('/list', {
        params: params,
      });

      return data;
    } catch (e) {
      return false;
    }
  }

  async createNewTask(taskData: any) {
    try {
      const { data } = await this._axios.post('/create', taskData);

      return data;
    } catch (e) {
      return false;
    }
  }

  async updateTask(taskId: any, taskData: any) {
    try {
      const { data } = await this._axios.patch(
        `/${taskId}/update`,
        taskData
      );

      return data;
    } catch (e) {
      return false;
    }
  }

  async deleteTask(taskIds: any) {
    try {
      const { data } = await this._axios.delete('/bulk-delete', {
        data: { ids: taskIds },
      });

      return data;
    } catch (e) {
      return false;
    }
  }

  async getTask(taskId: any) {
    try {
      const { data } = await this._axios.get(`/${taskId}`);
      return data;
    } catch (e) {
      return false;
    }
  }

  async getSubtasks(taskId: any) {
    try {
      const { data } = await this._axios.get(`/${taskId}/subtasks`);
      return data;
    } catch (e) {
      return false;
    }
  }
}

export default TaskAPI;
