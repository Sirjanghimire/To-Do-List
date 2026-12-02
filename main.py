
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from fastapi.staticfiles import StaticFiles
import sqlite3
from database import init_db

app = FastAPI()
init_db()

class Task(BaseModel):
    title: str

class TaskUpdate(BaseModel):
    completed: bool

def connect_db():
    conn = sqlite3.connect("tasks.db")
    conn.row_factory = sqlite3.Row
    return conn


# READ tasks
@app.get("/tasks")
def get_tasks():
    conn = connect_db()
    rows = conn.execute("SELECT * FROM tasks").fetchall()
    conn.close()

    return [dict(row) for row in rows]


# CREATE task
@app.post("/tasks")
def create_task(task: Task):
    conn = connect_db()

    cursor = conn.execute(
        "INSERT INTO tasks (title) VALUES (?)",
        (task.title,)
    )

    task_id = cursor.lastrowid
    conn.commit()
    conn.close()

    return {
        "id": task_id,
        "title": task.title,
        "completed": False
    }


# UPDATE task
@app.patch("/tasks/{task_id}")
def update_task(task_id: int, task: TaskUpdate):
    conn = connect_db()

    cursor = conn.execute(
        "UPDATE tasks SET completed = ? WHERE id = ?",
        (int(task.completed), task_id)
    )

    found = cursor.rowcount
    conn.commit()
    conn.close()

    if not found:
        raise HTTPException(404, "Task not found")

    return {"message": "Task updated"}


# DELETE task
@app.delete("/tasks/{task_id}")
def delete_task(task_id: int):
    conn = connect_db()

    cursor = conn.execute(
        "DELETE FROM tasks WHERE id = ?",
        (task_id,)
    )

    found = cursor.rowcount
    conn.commit()
    conn.close()

    if not found:
        raise HTTPException(404, "Task not found")

    return {"message": "Task deleted"}


# Serve the frontend
app.mount("/", StaticFiles(directory="static", html=True), name="static")
