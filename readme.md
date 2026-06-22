# Task Manager CLI

A simple command-line Task Manager built with Node.js. Tasks are stored in JSON files and can be managed directly from the terminal.

## Features

* Create task files
* Add tasks
* Update task status

  * Pending
  * Started
  * Completed
* List all tasks
* List pending tasks
* List started tasks
* List completed tasks
* Delete tasks
* Automatic creation and update timestamps
* JSON-based storage (no database required)

---

## Getting Started

### Prerequisites

* Node.js installed on your system

### Run the Application

```bash
node index.js
```

---

## Available Commands

### Create a Task File

```bash
create todo
```

Creates:

```text
todo.json
```

---

### Add a Task

```bash
add todo Learn Node.js
```

---

### Mark a Task as Started

```bash
start todo 1
```

---

### Mark a Task as Completed

```bash
complete todo 1
```

---

### Mark a Task as Pending

```bash
pending todo 1
```

---

### List All Tasks

```bash
listall todo
```

Example Output:

```js
[
  {
    task: "Learn Node.js",
    progress: "start"
  }
]
```

---

### List Started Tasks

```bash
list--s todo
```

---

### List Completed Tasks

```bash
list--c todo
```

---

### List Pending Tasks

```bash
list--p todo
```

---

### Delete a Task

```bash
delete todo 1
```

Removes the task with ID `1`.

---

## Example Workflow

```bash
create todo

add todo Learn Node.js
add todo Build a Task Manager

listall todo

pending todo 1

list--p todo

start todo 1

list--s todo

complete todo 1

list--c todo

delete todo 2
```

---

## Task Structure

Each task is stored as:

```json
{
  "id": 1,
  "task": "Learn Node.js",
  "progress": "pending",
  "createdAt": "6/22/2026, 10:00:00 AM",
  "updatedAt": "6/22/2026, 10:00:00 AM"
}
```

---

## Project Structure

```text
Task-Manager/
│
├── index.js
├── README.md
└── .gitignore
```

---

## Technologies Used

* Node.js
* JavaScript (ES Modules)
* File System (`fs`)
* Readline (`readline`)

---

## Future Improvements

* Edit existing tasks
* Search tasks
* Sort tasks by status
* Add task priorities
* Better error handling
* Colored terminal output

---

## License

This project is open source and available under the MIT License.
