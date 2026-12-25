import api from './axios';
import * as demo from './demo';
//create a function for each call to keep a clean code
// in demo mode the data comes from the browser, not from the API
export const getProjects = () => (demo.isDemo() ? demo.getProjects() : api.get('/projects'));
export const createProject = (name) =>
  demo.isDemo() ? demo.createProject(name) : api.post('/projects', { name });
export const deleteProject = (id) =>
  demo.isDemo() ? demo.deleteProject(id) : api.delete(`/projects/${id}`);
