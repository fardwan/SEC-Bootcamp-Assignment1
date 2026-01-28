## Task Tracker CLI

### Project Overview
This is a simple command line task tracker built with Node.js and JavaScript.
It lets you manage your tasks directly from the terminal, 
and all your tasks are saved in a JSON file so your data stays safe between sessions.

The application supports:
- Adding tasks
- Listing tasks
- Marking tasks as completed
- Deleting tasks
- Filtering tasks by status and priority

---

### How to Run the Project

1. Ensure Node.js is installed.
2. Open terminal in the project directory.
3. Run commands using:

node index.js <command>

---

### Available Commands

Add a Task:
node index.js add "Buy milk" --priority high

List Tasks:
node index.js list

List Completed Tasks:
node index.js list --completed

List Pending Tasks:
node index.js list --pending

Filter by Priority:
node index.js list --priority high

Mark Task as Completed:
node index.js done 1

Delete a Task:
node index.js delete 1

---

### Sample Output

Added #1: "Buy milk" [high]

Tasks:
#1 | done | high | Buy milk

---

### Synchronous vs Asynchronous Code

Synchronous code do stuff one by one. If one thing take long, whole program wait.
Asynchronous code can do other stuff while waiting, like reading or writing file.
This project use async so program don’t stop when doing file.

---

### JavaScript Event Loop

JavaScript has something called event loop.
When async stuff runs, it goes to background.
After it’s done, it waits in line and runs when main code finishes.
This way Node.js can do many things at the same time.

