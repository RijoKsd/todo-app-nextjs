"use client";

import { useFormStatus } from "react-dom";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button 
      type="submit" 
      disabled={pending} 
      className="btn" 
      style={{ width: 'auto', padding: '0.75rem 1.5rem', minWidth: '80px' }}
    >
      {pending ? <div className="spinner"></div> : "Add"}
    </button>
  );
}

export default function AddTodoForm({ addTodoAction }) {
  return (
    <form 
      action={async (formData) => {
        await addTodoAction(formData);
        // Clear input after success if needed, though Server Actions revalidate
        const input = document.getElementById("task-input");
        if (input) input.value = "";
      }} 
      className="add-todo-form"
    >
      <input 
        id="task-input"
        type="text" 
        name="task" 
        placeholder="Add a new task..." 
        required 
        className="add-todo-input"
      />
      <SubmitButton />
    </form>
  );
}
