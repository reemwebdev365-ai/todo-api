# Task API

A simple CRUD API for managing a to-do list, built with **Node.js** and **Express**. Data is stored in memory (no database yet). The API supports full Create, Read, Update, and Delete operations, with input validation and interactive documentation via Swagger UI.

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

