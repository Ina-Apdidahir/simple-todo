
import React from "react";

export default function TodoInput({ input, setInput, handleAddOrUpdate, editId }) {
  return (
    <div className="input-area">
      <input
        type="text"
        placeholder="Enter a todo..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={handleAddOrUpdate}>
        {editId ? "Update" : "Add"}
      </button>
    </div>
  );
}
