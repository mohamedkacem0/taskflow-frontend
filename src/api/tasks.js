import api from './axios';
import * as demo from './demo';
//create a function for each call to keep a clean code
// in demo mode the data comes from the browser, not from the API
export const getTasks = (filters = {}) =>
  demo.isDemo() ? demo.getTasks(filters) : api.get('/tasks', { params: filters });
export const createTask = (data) => (demo.isDemo() ? demo.createTask(data) : api.post('/tasks', data));
export const updateTask = (id, data) =>
  demo.isDemo() ? demo.updateTask(id, data) : api.put(`/tasks/${id}`, data);
export const deleteTask = (id) => (demo.isDemo() ? demo.deleteTask(id) : api.delete(`/tasks/${id}`));
