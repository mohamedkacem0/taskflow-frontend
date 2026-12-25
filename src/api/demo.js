// Demo mode: the same functions as projects.js and tasks.js, but the data is
// fake and lives only in this browser (localStorage). It never calls the API.
const KEY = 'demoData';

const initialData = {
  nextId: 100,
  projects: [
    { id: 1, name: 'Web de la cafetería' },
    { id: 2, name: 'Viaje a Lisboa' },
  ],
  tasks: [
    { id: 3, title: 'Diseñar la página de inicio', status: 'completed', projectId: 1 },
    { id: 4, title: 'Añadir la carta de cafés', status: 'pending', projectId: 1 },
    { id: 5, title: 'Reservar el hotel', status: 'completed', projectId: 2 },
    { id: 6, title: 'Buscar billetes de tren', status: 'pending', projectId: 2 },
    { id: 7, title: 'Comprar pan', status: 'pending', projectId: null },
  ],
};

const read = () => JSON.parse(localStorage.getItem(KEY));
const save = (data) => localStorage.setItem(KEY, JSON.stringify(data));

export const isDemo = () => localStorage.getItem(KEY) !== null;
export const startDemo = () => save(initialData);
export const endDemo = () => localStorage.removeItem(KEY);

// async and { data }, so they can be used exactly like the axios calls
export const getProjects = async () => ({ data: read().projects });

export const createProject = async (name) => {
  const data = read();
  const project = { id: data.nextId++, name };
  data.projects.push(project);
  save(data);
  return { data: project };
};

export const deleteProject = async (id) => {
  const data = read();
  data.projects = data.projects.filter((p) => p.id !== id);
  // like the real database: the tasks stay, without a project
  data.tasks = data.tasks.map((t) => (t.projectId === id ? { ...t, projectId: null } : t));
  save(data);
};

export const getTasks = async ({ projectId } = {}) => {
  const { tasks } = read();
  return { data: projectId ? tasks.filter((t) => t.projectId === projectId) : tasks };
};

export const createTask = async ({ title, projectId }) => {
  const data = read();
  // the <select> gives the id as text
  const task = { id: data.nextId++, title, status: 'pending', projectId: Number(projectId) || null };
  data.tasks.push(task);
  save(data);
  return { data: task };
};

export const updateTask = async (id, changes) => {
  const data = read();
  data.tasks = data.tasks.map((t) => (t.id === id ? { ...t, ...changes } : t));
  save(data);
};

export const deleteTask = async (id) => {
  const data = read();
  data.tasks = data.tasks.filter((t) => t.id !== id);
  save(data);
};
