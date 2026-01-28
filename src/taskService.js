const { loadTasks, saveTasks } = require("./taskRepository");

const ALLOWED_PRIORITIES = ["low", "medium", "high"];

function normalizePriority(priority) {
	const p = String(priority || "medium").toLowerCase();
	if (!ALLOWED_PRIORITIES.includes(p)) {
		throw new Error('Invalid priority. Use: "low", "medium", "high".');
	}
	return p;
}

function getNextId(tasks) {
	if (tasks.length === 0) return 1;
	const maxId = Math.max(...tasks.map(t => t.id));
	return maxId + 1;
}

async function addTask(title, priority) {
	const tasks = await loadTasks();

	const newTask = {
		id: getNextId(tasks),
		title,
		completed: false,
		priority: normalizePriority(priority),
		createdAt: new Date().toISOString()
	};

	const updatedTasks = [...tasks, newTask];
	await saveTasks(updatedTasks);

	return newTask;
}

/**
 * filter = { status: "all"|"completed"|"pending", priority: "low"|"medium"|"high"|null }
 */
async function listTasks(filter = { status: "all", priority: null }) {
	let tasks = await loadTasks();

	if (filter.status === "completed") {
		tasks = tasks.filter(t => t.completed);
	} else if (filter.status === "pending") {
		tasks = tasks.filter(t => !t.completed);
	}

	if (filter.priority) {
		tasks = tasks.filter(t => t.priority === filter.priority);
	}

	return tasks.sort((a, b) => a.id - b.id);
}

async function markDone(id) {
	const tasks = await loadTasks();

	let updatedTask = null;

	const updatedTasks = tasks.map(task => {
		if (task.id === id) {
			updatedTask = { ...task, completed: true };
			return updatedTask;
		}
		return task;
	});

	if (!updatedTask) {
		throw new Error("Task not found");
	}

	await saveTasks(updatedTasks);
	return updatedTask;
}

async function deleteTask(id) {
	const tasks = await loadTasks();

	const removedTask = tasks.find(t => t.id === id);
	if (!removedTask) {
		throw new Error("Task not found");
	}

	const updatedTasks = tasks.filter(t => t.id !== id);
	await saveTasks(updatedTasks);

	return removedTask;
}

module.exports = { addTask, listTasks, markDone, deleteTask };