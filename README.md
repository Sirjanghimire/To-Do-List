# Full-Stack To-Do List

A simple full-stack task management application built to explore frontend development, REST APIs, backend engineering and persistent storage.

## Features

- Add and delete tasks
- Mark tasks as completed
- Persistent storage using SQLite
- Minimal responsive interface
- REST API with interactive documentation

## Technology Stack

- Frontend: HTML, CSS, JavaScript
- Backend: Python, FastAPI
- ASGI Server: Uvicorn
- Database: SQLite

## Architecture

Browser → HTTP Requests → Uvicorn → FastAPI → SQLite

## Getting Started

Clone the repository:

```bash
git clone https://github.com/Sirjanghimire/To-Do-List.git
cd To-Do-List
```

Create and activate a virtual environment, then install dependencies:

```bash
pip install -r requirements.txt
```

Run the application:

```bash
python -m uvicorn main:app --port 8080
```

Application: http://127.0.0.1:8080

API documentation: http://127.0.0.1:8080/docs

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /tasks | Retrieve all tasks |
| POST | /tasks | Create a task |
| PATCH | /tasks/{task_id} | Update completion status |
| DELETE | /tasks/{task_id} | Delete a task |

## Learning Outcomes

This project explores full-stack architecture, DOM manipulation, asynchronous JavaScript, HTTP communication, API routing, SQL queries, database persistence and backend integration.