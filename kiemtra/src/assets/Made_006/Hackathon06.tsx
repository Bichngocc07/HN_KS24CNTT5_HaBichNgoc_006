import { useState } from "react";
import { FaTrash, FaEdit } from "react-icons/fa";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: "", completed: false },
    { id: 2, text: "", completed: true },
  ]);
  const [newTodo, setNewTodo] = useState("");
  const [error, setError] = useState("");
  const [editId, setEditId] = useState<number | null>(null);

  // thêm 
  const addTodo = () => {
    if (!newTodo.trim()) {
      setError("");
      return;
    }
    if (editId !== null) {
      setTodos(
        todos.map((t) =>
          t.id === editId ? { ...t, text: newTodo } : t
        )
      );
      setEditId(null);
    } else {
      setTodos([
        ...todos,
        { id: Date.now(), text: newTodo, completed: false },
      ]);
    }
    setNewTodo("");
    setError("");
  };

  

  

  

  // đếm hoàn thành
  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div style={{ maxWidth: "500px", margin: "300px auto", textAlign: "center" }}>
      <h2>⚡Quản Lý Hóa Đơn Tiền Điện</h2>

      
        
      <div style={{ display: "flex", marginBottom: "10px" }}>
        <h4>+Thêm hóa đơn mới </h4>
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Tên chủ hộ"
          style={{ flex: 1, padding: "10px" }}
        />
         <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Số tiền "
          style={{ flex: 1, padding: "10px" }}
        />
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Chưa thanh toán "
          style={{ flex: 1, padding: "10px" }}
        />
        <button
          onClick={addTodo}
          style={{
            background: "#2563eb",
            color: "white",
            padding: "10px 15px",
            border: "none",
            cursor: "pointer",
          }}
        >
          {editId !== null ? "Lưu" : "Thêm"}
        </button>
      </div>

      {error && <p style={{ color: "red" }}>{error}</p>}

      
    </div>
    
  );
}
