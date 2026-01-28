const fs = require("fs/promises");
const path = require("path");

const filePath = path.join(__dirname, "..", "data", "tasks.json");

async function loadTasks() {
	try {
		const data = await fs.readFile(filePath, "utf-8");
		return JSON.parse(data);
	} catch (err) {
		// Kalau file tak wujud, create tasks.json dengan empty array
		if (err.code === "ENOENT") {
			await fs.mkdir(path.dirname(filePath), { recursive: true });
			await fs.writeFile(filePath, JSON.stringify([], null, 2));
			return [];
		}

		// Kalau JSON rosak / error lain, return empty array
		return [];
	}
}

async function saveTasks(tasks) {
	await fs.writeFile(
		filePath,
		JSON.stringify(tasks, null, 2),
		"utf-8"
	);
}

module.exports = { loadTasks, saveTasks };