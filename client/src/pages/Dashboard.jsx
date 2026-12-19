
import AddTaskModal from "../components/AddTaskModal";
import CreateProjectModal from "../components/CreateProjectModal";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  CalendarDays,
  Settings,
  Search,
  Bell,
  Plus,
  ArrowUpRight,
  Clock3,
  CircleCheck,
  CircleDashed,
  MoreHorizontal,
  Code2,
  Menu,
  Trash2,
  Pencil,
  ArrowLeft,
  Filter,
  X
} from "lucide-react";
import {
  getProjects,
  getProjectTasks,
  updateTask,
  deleteTask,
  updateProject,
  deleteProject
} from "../services/api";

import { useAuth } from "../context/AuthContext";


import "./Dashboard.css";

const projectColors = ["purple", "blue", "green", "orange"];

function formatDate(date) {
  if (!date) return "No date";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short"
  });
}

function Dashboard() {
  const { token, user } = useAuth();

  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showProjectModal, setShowProjectModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);
  const [editingProject, setEditingProject] = useState(null);
  const [detailsProject, setDetailsProject] = useState(null);
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");

  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [updatingTaskId, setUpdatingTaskId] = useState(null);

  const handleTaskStatus = async (task) => {
    if (updatingTaskId === task._id) return;

    try {
      setUpdatingTaskId(task._id);
      setError("");

      const newStatus =
        task.status === "completed" ? "todo" : "completed";

      await updateTask(task._id, { status: newStatus }, token);
      setRefreshTrigger((previous) => previous + 1);
    } catch (err) {
      setError(err.message || "Unable to update task status.");
    } finally {
      setUpdatingTaskId(null);
    }
  };

  const handleUpdateTaskStatus = async (task, newStatus) => {
    if (!newStatus || task.status === newStatus || updatingTaskId === task._id) {
      return;
    }

    try {
      setUpdatingTaskId(task._id);
      setError("");
      await updateTask(task._id, { status: newStatus }, token);
      setRefreshTrigger((previous) => previous + 1);
    } catch (err) {
      setError(err.message || "Unable to update task status.");
    } finally {
      setUpdatingTaskId(null);
    }
  };

  const handleDeleteTask = async (taskId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    try {
      setError("");
      await deleteTask(taskId, token);
      setRefreshTrigger((previous) => previous + 1);
    } catch (err) {
      setError(err.message || "Unable to delete task.");
    }
  };
  const handleEditProject = (project) => {
  setEditingProject(project);
};

const handleDeleteProject = async (project) => {
  const confirmed = window.confirm(
    `Delete "${project.title}" and all its tasks? This cannot be undone.`
  );

  if (!confirmed) return;

  try {
    setError("");

    await deleteProject(project._id, token);

    setRefreshTrigger((previous) => previous + 1);
  } catch (err) {
    setError(err.message || "Unable to delete project.");
  }
};

  const handleEditTask = (task) => {
    const project = projects.find(
      (item) => String(item._id) === String(task.project?._id || task.project)
    );

    if (!project) {
      setError("Unable to find the task's project.");
      return;
    }

    setSelectedProject(project);
    setSelectedTask(task);
  };

  const closeTaskModal = () => {
    setSelectedProject(null);
    setSelectedTask(null);
  };

  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      try {
        setLoading(true);
        setError("");

        const projectData = await getProjects(token);
        const projectList = projectData.projects || [];

        const taskResults = await Promise.all(
          projectList.map(async (project) => {
            const taskData = await getProjectTasks(
              project._id,
              token
            );

            return (taskData.tasks || []).map((task) => ({
              ...task,
              projectName: project.title
            }));
          })
        );

        const allTasks = taskResults.flat();

        if (active) {
          setProjects(projectList);
          setTasks(allTasks);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Unable to load dashboard data.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    if (token) {
      loadDashboard();
    }

    return () => {
      active = false;
    };
  }, [token, refreshTrigger]);

  const completedTasks = tasks.filter(
    (task) => task.status === "completed"
  ).length;

  const pendingTasks = tasks.length - completedTasks;

  const detailsTasks = detailsProject
    ? tasks.filter(
        (task) =>
          String(task.project?._id || task.project) ===
          String(detailsProject._id)
      )
    : [];

  const filteredDetailsTasks = detailsTasks.filter((task) => {
    const matchesStatus =
      statusFilter === "all" || task.status === statusFilter;
    const matchesPriority =
      priorityFilter === "all" || task.priority === priorityFilter;

    return matchesStatus && matchesPriority;
  });

  const getProjectProgress = (projectId) => {
    const projectTasks = tasks.filter(
      (task) => String(task.project?._id || task.project) === String(projectId)
    );

    if (projectTasks.length === 0) return 0;

    const completed = projectTasks.filter(
      (task) => task.status === "completed"
    ).length;

    return Math.round(
      (completed / projectTasks.length) * 100
    );
  };

  const getProjectTaskCount = (projectId) => {
    const projectTasks = tasks.filter(
      (task) => String(task.project?._id || task.project) === String(projectId)
    );

    const completed = projectTasks.filter(
      (task) => task.status === "completed"
    ).length;

    return `${completed}/${projectTasks.length}`;
  };

  const getProjectStatus = (progress) => {
    if (progress === 100) return "Completed";
    if (progress >= 75) return "Almost Done";
    if (progress > 0) return "In Progress";
    return "Not Started";
  };

  if (loading) {
    return (
      <div className="app-loading">
        Loading your DevTrack workspace...
      </div>
    );
  }

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <Code2 size={23} />
          </div>
          <span>DevTrack</span>
        </div>

        <div className="workspace-label">WORKSPACE</div>

        <nav className="sidebar-nav">
          <a className="nav-item active" href="#overview">
            <LayoutDashboard size={19} />
            <span>Overview</span>
          </a>

          <a className="nav-item" href="#projects">
            <FolderKanban size={19} />
            <span>Projects</span>
          </a>

          <a className="nav-item" href="#tasks">
            <CheckSquare size={19} />
            <span>My Tasks</span>
          </a>

          <a className="nav-item" href="#calendar">
            <CalendarDays size={19} />
            <span>Calendar</span>
          </a>
        </nav>

        <div className="sidebar-bottom">
          <a className="nav-item" href="#settings">
            <Settings size={19} />
            <span>Settings</span>
          </a>

          <div className="profile-card">
            <div className="avatar">
              {user?.name?.charAt(0).toUpperCase() || "U"}
            </div>
            <div className="profile-info">
              <strong>{user?.name || "User"}</strong>
              <span>My Workspace</span>
            </div>
            <MoreHorizontal size={19} />
          </div>
        </div>
      </aside>

      <main className="main-content" id="overview">
        <header className="topbar">
          <div className="mobile-brand">
            <Menu size={22} />
            <strong>DevTrack</strong>
          </div>

          <div className="breadcrumb">
            Workspace <span>/</span> Overview
          </div>

          <div className="topbar-actions">
            <button className="icon-button" aria-label="Search">
              <Search size={19} />
            </button>

            <button
              className="icon-button notification"
              aria-label="Notifications"
            >
              <Bell size={19} />
              <span></span>
            </button>

            <div className="top-avatar">
              {user?.name?.charAt(0).toUpperCase() || "U"}
            </div>
          </div>
        </header>

        <section className="page-content">
          <div className="welcome-section">
            <div>
              <p className="eyebrow">YOUR WORKSPACE</p>
              <h1>Dashboard</h1>
              <p className="welcome-subtitle">
                Welcome back, {user?.name || "Developer"}!
                Here's what's happening with your projects.
              </p>
            </div>

            <button
              className="primary-button"
              onClick={() => setShowProjectModal(true)}
            >
              <Plus size={18} />
              New Project
            </button>
          </div>

          {error && (
            <div className="auth-error">
              {error}
            </div>
          )}

          <section className="stats-grid">
            <div className="stat-card">
              <div className="stat-top">
                <span>Total Projects</span>
                <FolderKanban size={20} />
              </div>
              <h2>{projects.length.toString().padStart(2, "0")}</h2>
              <p>Projects in your workspace</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Total Tasks</span>
                <CheckSquare size={20} />
              </div>
              <h2>{tasks.length}</h2>
              <p>Tasks across all projects</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Completed</span>
                <CircleCheck size={20} />
              </div>
              <h2>{completedTasks}</h2>
              <p>Tasks successfully completed</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Pending Tasks</span>
                <Clock3 size={20} />
              </div>
              <h2>{pendingTasks}</h2>
              <p>Tasks waiting for completion</p>
            </div>
          </section>

          <section className="content-section" id="projects">
            <div className="section-heading">
              <div>
                <h2>Recent Projects</h2>
                <p>Keep track of your ongoing work.</p>
              </div>
              <button className="text-button">
                View all <ArrowUpRight size={16} />
              </button>
            </div>

            <div className="projects-grid">
              {projects.length === 0 ? (
                <p>No projects yet. Create your first project!</p>
              ) : (
                projects.map((project, index) => {
                  const progress = getProjectProgress(project._id);
                  const color =
                    projectColors[index % projectColors.length];

                  return (
                    <article
                      className="project-card"
                      key={project._id}
                    >
                      <div className="project-card-top">
                        <div className={`project-icon ${color}`}>
                          <FolderKanban size={21} />
                        </div>
                        <div className="project-actions">
  <button
    type="button"
    className="project-action-button"
    onClick={() => handleEditProject(project)}
    title="Edit project"
    aria-label="Edit project"
  >
    <Pencil size={16} />
  </button>

  <button
    type="button"
    className="project-action-button project-delete-button"
    onClick={() => handleDeleteProject(project)}
    title="Delete project"
    aria-label="Delete project"
  >
    <Trash2 size={16} />
  </button>
</div>
                      </div>

                      <button
                        className="text-button"
                        onClick={() => {
                          setSelectedProject(project);
                          setSelectedTask(null);
                        }}
                      >
                        <Plus size={16} />
                        Add Task
                      </button>

                      <button
                        type="button"
                        className="project-details-button"
                        onClick={() => {
                          setDetailsProject(project);
                          setStatusFilter("all");
                          setPriorityFilter("all");
                        }}
                      >
                        View Project Details
                        <ArrowUpRight size={15} />
                      </button>

                      <h3>{project.title}</h3>
                      <p className="project-description">
                        {project.description || "No description provided"}
                      </p>

                      <div className="project-meta">
                        <span>{getProjectStatus(progress)}</span>
                        <span>
                          {getProjectTaskCount(project._id)} tasks
                        </span>
                      </div>

                      <div className="progress-track">
                        <div
                          className={`progress-fill ${color}`}
                          style={{ width: `${progress}%` }}
                        />
                      </div>

                      <div className="progress-label">
                        <span>Progress</span>
                        <strong>{progress}%</strong>
                      </div>
                    </article>
                  );
                })
              )}
            </div>
          </section>

          <section className="content-section" id="tasks">
            <div className="section-heading">
              <div>
                <h2>My Tasks</h2>
                <p>Stay on top of your daily activities.</p>
              </div>
              <button className="text-button">
                View all <ArrowUpRight size={16} />
              </button>
            </div>

            <div className="task-table">
              <div className="task-table-header">
                <span>TASK</span>
                <span>PROJECT</span>
                <span>PRIORITY</span>
                <span>DUE DATE</span>
              </div>

              {tasks.length === 0 ? (
                <p>No tasks found. Add tasks to your projects.</p>
              ) : (
                tasks.map((task) => (
                  <div className="task-row" key={task._id}>
                    <div className="task-title">
                      <button
                        type="button"
                        className="task-status-button"
                        onClick={() => handleTaskStatus(task)}
                        disabled={updatingTaskId === task._id}
                        aria-label={
                          task.status === "completed"
                            ? "Mark task as pending"
                            : "Mark task as completed"
                        }
                        title={
                          task.status === "completed"
                            ? "Mark as pending"
                            : "Mark as completed"
                        }
                      >
                        {task.status === "completed" ? (
                          <CircleCheck
                            className="completed-icon"
                            size={19}
                          />
                        ) : (
                          <CircleDashed size={19} />
                        )}
                      </button>

                      <span
                        className={
                          task.status === "completed" ? "task-done" : ""
                        }
                      >
                        {task.title}
                      </span>

                      <button
                        type="button"
                        className="task-edit-button"
                        onClick={() => handleEditTask(task)}
                        title="Edit task"
                        aria-label="Edit task"
                      >
                        <Pencil size={15} />
                      </button>

                      <button
                        type="button"
                        className="task-delete-button"
                        onClick={() => handleDeleteTask(task._id)}
                        title="Delete task"
                        aria-label="Delete task"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <span className="task-project">
                      {task.projectName}
                    </span>

                    <span>
                      <span
                        className={`priority ${(task.priority || "low").toLowerCase()}`}
                      >
                        {task.priority || "Low"}
                      </span>
                    </span>

                    <span className="task-date">
                      {formatDate(task.dueDate)}
                    </span>
                  </div>
                ))
              )}
            </div>
          </section>

          <footer className="dashboard-footer">
            DevTrack © 2026 · Built for developers.
          </footer>
        </section>
      </main>

      {detailsProject && (
        <div
          className="modal-overlay project-details-overlay"
          onClick={() => setDetailsProject(null)}
        >
          <section
            className="project-details-panel"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="project-details-header">
              <button
                type="button"
                className="project-details-back"
                onClick={() => setDetailsProject(null)}
              >
                <ArrowLeft size={17} />
                Back to dashboard
              </button>

              <button
                type="button"
                className="modal-close"
                onClick={() => setDetailsProject(null)}
                aria-label="Close project details"
              >
                <X size={20} />
              </button>
            </div>

            <p className="eyebrow">PROJECT OVERVIEW</p>
            <h2>{detailsProject.title}</h2>
            <p className="project-details-description">
              {detailsProject.description || "No description provided."}
            </p>

            <div className="project-details-meta">
              <div>
                <span>Status</span>
                <strong>
                  {detailsProject.status === "on-hold"
                    ? "On Hold"
                    : (detailsProject.status || "planning")
                        .replace(/^./, (letter) => letter.toUpperCase())}
                </strong>
              </div>
              <div>
                <span>Priority</span>
                <strong>
                  {(detailsProject.priority || "medium")
                    .replace(/^./, (letter) => letter.toUpperCase())}
                </strong>
              </div>
              <div>
                <span>Deadline</span>
                <strong>{formatDate(detailsProject.deadline)}</strong>
              </div>
              <div>
                <span>Tasks</span>
                <strong>
                  {detailsTasks.filter((task) => task.status === "completed").length}
                  {" / "}
                  {detailsTasks.length} completed
                </strong>
              </div>
            </div>

            <div className="project-details-progress">
              <div>
                <strong>Project progress</strong>
                <strong>{getProjectProgress(detailsProject._id)}%</strong>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill purple"
                  style={{ width: `${getProjectProgress(detailsProject._id)}%` }}
                />
              </div>
            </div>

            <div className="project-details-task-heading">
              <div>
                <h3>Project Tasks</h3>
                <p>{filteredDetailsTasks.length} tasks shown</p>
              </div>
              <button
                type="button"
                className="primary-button"
                onClick={() => {
                  setSelectedProject(detailsProject);
                  setSelectedTask(null);
                  setDetailsProject(null);
                }}
              >
                <Plus size={16} />
                Add Task
              </button>
            </div>

            <div className="project-task-filters">
              <label>
                <Filter size={15} />
                Status
                <select
                  value={statusFilter}
                  onChange={(event) => setStatusFilter(event.target.value)}
                >
                  <option value="all">All statuses</option>
                  <option value="todo">To Do</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </label>

              <label>
                Priority
                <select
                  value={priorityFilter}
                  onChange={(event) => setPriorityFilter(event.target.value)}
                >
                  <option value="all">All priorities</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </label>
            </div>

            <div className="project-details-task-list">
              {filteredDetailsTasks.length === 0 ? (
                <p className="project-details-empty">
                  No tasks match these filters.
                </p>
              ) : (
                filteredDetailsTasks.map((task) => (
                  <div className="project-details-task" key={task._id}>
                    <div>
                      <strong className={task.status === "completed" ? "task-done" : ""}>
                        {task.title}
                      </strong>
                      <span>{task.description || "No description"}</span>
                    </div>
                    <span className={`priority ${(task.priority || "low").toLowerCase()}`}>
                      {task.priority || "Low"}
                    </span>
                    <span className="project-details-task-date">
                      {formatDate(task.dueDate)}
                    </span>
                    <select
                      className={`project-task-status-select status-${task.status || "todo"}`}
                      value={task.status || "todo"}
                      disabled={updatingTaskId === task._id}
                      onChange={(event) =>
                        handleUpdateTaskStatus(task, event.target.value)
                      }
                      aria-label={`Change status for ${task.title}`}
                    >
                      <option value="todo">To Do</option>
                      <option value="in-progress">In Progress</option>
                      <option value="completed">Completed</option>
                    </select>
                    <button
                      type="button"
                      className="task-edit-button"
                      onClick={() => {
                        setSelectedProject(detailsProject);
                        setSelectedTask(task);
                        setDetailsProject(null);
                      }}
                      aria-label={`Edit ${task.title}`}
                      title="Edit task"
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      type="button"
                      className="task-delete-button"
                      onClick={() => handleDeleteTask(task._id)}
                      aria-label={`Delete ${task.title}`}
                      title="Delete task"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>
      )}

      {(showProjectModal || editingProject) && (
  <CreateProjectModal
    project={editingProject}
    token={token}
    onClose={() => {
      setShowProjectModal(false);
      setEditingProject(null);
    }}
    onCreated={() => setRefreshTrigger((prev) => prev + 1)}
  />
)}

      {selectedProject && (
        <AddTaskModal
          project={selectedProject}
          task={selectedTask}
          token={token}
          onClose={closeTaskModal}
          onCreated={() => setRefreshTrigger((prev) => prev + 1)}
        />
      )}
    </div>
  );
}

export default Dashboard;
