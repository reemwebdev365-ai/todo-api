# Task API

A simple CRUD API for managing a to-do list, built with **Node.js** and **Express**. Data is stored in a SQLite database (`tasks.db`), so it survives server restarts. The project follows a layered architecture (routes → services → repositories) for clear separation of concerns. The API supports full Create, Read, Update, and Delete operations, with input validation and interactive documentation via Swagger UI.

## How to Run

1. Clone this repository:

```
git clone https://github.com/reemwebdev365-ai/todo-api.git
cd todo-api
```

2. Install dependencies:

```
npm install
```

3. Start the server:

```
node index.js
```

4. The API will be running at `http://localhost:3000`

5. Open the interactive documentation at `http://localhost:3000/docs`

## Database

This project uses **SQLite** for data storage.

**Why SQLite?** It requires no separate server or installation — the entire database is a single file. It's ideal for small projects and learning, and it proves the core lesson of this assignment: swapping storage from memory to disk doesn't require changing the API itself.

**Where the database lives:** `tasks.db`, in the project root. It's created automatically the first time the server runs — if it doesn't exist, `better-sqlite3` creates it, and the `tasks` table is created and seeded with 3 example tasks only if the table is empty. The file is git-ignored, so every fresh clone starts with a clean database.

**Example SQL query I ran in DB Browser:**
```sql
SELECT * FROM tasks WHERE done = 1;
```
This returned only the tasks marked as completed — a live view of the exact same data the API serves through `GET /tasks`.

**A note on restarts:** After deleting all rows manually and restarting the server, the seeded tasks came back with IDs starting from 5 instead of 1. This is because SQLite's `AUTOINCREMENT` never reuses an id, even after the row is deleted — it always keeps counting up. This is intentional behavior, not a bug.

![Tasks table in DB Browser](./Screenshot4%20DB%20Browser.png)

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/` | API info |
| GET | `/health` | Health check |
| GET | `/tasks` | List all tasks |
| GET | `/tasks/:id` | Get a single task by id |
| POST | `/tasks` | Create a new task |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

## Example Request

```
curl -i -X POST http://localhost:3000/tasks -H "Content-Type: application/json" -d "{\"title\":\"Buy milk\"}"
```

Response:

```
HTTP/1.1 201 Created
Content-Type: application/json; charset=utf-8

{"id":4,"title":"Buy milk","done":false}
```

## Swagger UI

Interactive API documentation, tested via "Try it out":

![Swagger UI showing all endpoints](Screenshot1%20GET.png)

