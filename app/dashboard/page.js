import { auth, signOut } from "@/lib/auth";
import { query } from "@/lib/db";
import { revalidatePath } from "next/cache";
import TodoCheckbox from "@/components/TodoCheckbox";

export default async function DashboardPage() {
  const session = await auth();
  const userId = session?.user?.id;

  // 1. Fetch Todos for this user
  const result = await query(
    "SELECT * FROM todos WHERE user_id = $1 ORDER BY created_at DESC",
    [userId]
  );
  const todos = result.rows;

  // SERVER ACTIONS
  async function addTodo(formData) {
    "use server";
    const task = formData.get("task");
    const session = await auth();
    if (!task || !session) return;

    // RAW SQL: Add task
    await query(
      "INSERT INTO todos (user_id, task) VALUES ($1, $2)",
      [session.user.id, task]
    );
    revalidatePath("/dashboard");
  }

  async function toggleTodo(id) {
    "use server";
    const session = await auth();
    // RAW SQL: Flip the completed boolean
    await query(
      "UPDATE todos SET completed = NOT completed WHERE id = $1 AND user_id = $2",
      [id, session.user.id]
    );
    revalidatePath("/dashboard");
  }

  async function deleteTodo(id) {
    "use server";
    const session = await auth();
    // RAW SQL: Remove task
    await query(
      "DELETE FROM todos WHERE id = $1 AND user_id = $2",
      [id, session.user.id]
    );
    revalidatePath("/dashboard");
  }

  return (
    <div className="dashboard-container">
      <nav className="nav">
        <h2 style={{ fontWeight: 700 }}>My Tasks</h2>
        <form action={async () => { "use server"; await signOut(); }}>
          <button type="submit" style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}>
            Logout
          </button>
        </form>
      </nav>

      {/* Add Todo Form */}
      <form action={addTodo} className="add-todo-form">
        <input 
          type="text" 
          name="task" 
          placeholder="Add a new task..." 
          required 
          className="add-todo-input"
        />
        <button type="submit" className="btn" style={{ width: 'auto', padding: '0.75rem 1.5rem' }}>
          Add
        </button>
      </form>

      {/* Todo List */}
      <ul className="todo-list">
        {todos.length === 0 && (
          <li style={{ textAlign: 'center', padding: '2rem', color: '#94a3b8' }}>
            No tasks yet. Start by adding one above!
          </li>
        )}
        {todos.map((todo) => (
          <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
            <form action={toggleTodo.bind(null, todo.id)}>
              <TodoCheckbox completed={todo.completed} />
            </form>
            <span className="todo-text">{todo.task}</span>
            <form action={deleteTodo.bind(null, todo.id)}>
              <button type="submit" className="delete-btn" title="Delete task">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
              </button>
            </form>
          </li>
        ))}
      </ul>
    </div>
  );
}

/*
EXPLANATIONS:
- revalidatePath("/dashboard"): Tells Next.js to refresh the page data 
  instantly after we add/edit/delete a task.
- bind(null, todo.id): A neat way to pass the Task ID to our server actions 
  inside a form.
- NOT completed: This SQL logic simply flips true to false and vice-versa.
- user_id = $2: CRITICAL SECURITY. It ensures that even if someone guesses a 
  Todo ID, they can't delete it unless they are the owner.
*/
