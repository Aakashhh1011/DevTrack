
const API_URL = "http://172.20.10.2:5001/api";

async function apiRequest(endpoint, token, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      Authorization: `Bearer ${token}`,
      ...options.headers
    }
  });

  const data = await response.json();

  if (!response.ok) {
  console.error("API ERROR:", {
    endpoint,
    status: response.status,
    message: data.message
  });

  throw new Error(data.message || "API request failed");
}

  return data;
}

export function getProjects(token) {
  return apiRequest("/projects", token);
}

export function getProjectTasks(projectId, token) {
  return apiRequest(`/projects/${projectId}/tasks`, token);
}

export function createProject(projectData, token) {
  return apiRequest("/projects", token, {
    method: "POST",
    body: JSON.stringify(projectData)
  });
}

export function updateProject(projectId, updates, token) {
  return apiRequest(`/projects/${projectId}`, token, {
    method: "PUT",
    body: JSON.stringify(updates)
  });
}

export function deleteProject(projectId, token) {
  return apiRequest(`/projects/${projectId}`, token, {
    method: "DELETE"
  });
}

export function createTask(projectId, taskData, token) {
  return apiRequest(`/projects/${projectId}/tasks`, token, {
    method: "POST",
    body: JSON.stringify(taskData)
  });
}

export function updateTask(taskId, updates, token) {
  return apiRequest(`/tasks/${taskId}`, token, {
    method: "PUT",
    body: JSON.stringify(updates)
  });
}

export function deleteTask(taskId, token) {
  return apiRequest(`/tasks/${taskId}`, token, {
    method: "DELETE"
  });
}
