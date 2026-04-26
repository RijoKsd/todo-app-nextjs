"use client";

export default function TodoCheckbox({ completed }) {
  return (
    <input 
      type="checkbox" 
      defaultChecked={completed} 
      // This will automatically submit the surrounding form when clicked
      onChange={(e) => e.target.form.requestSubmit()}
      className="todo-checkbox"
    />
  );
}

/*
EXPLANATION:
- "use client": This marks the component as interactive.
- requestSubmit(): This is a built-in browser trick to trigger a form 
  submission programmatically.
*/
