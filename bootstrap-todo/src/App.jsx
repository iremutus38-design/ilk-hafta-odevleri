import { useState } from "react";

function App() {

  const [todos, setTodos] = useState([
    { id: 1, text: "React Öğren", completed: false }
  ]);

  const [input, setInput] = useState("");

  const addTodo = () => {

    if (!input.trim()) return;

    setTodos([
      ...todos,
      {
        id: Date.now(),
        text: input,
        completed: false
      }
    ]);

    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") addTodo();
  };

  const toggleTodo = (id) => {

    setTodos(
      todos.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (

    // bootstrap ile yapılan versiyonun tamamı bootstrap class'larıyla oluşturuldu. 
    <div
      className="vh-100 d-flex justify-content-center align-items-center"
      style={{
        background: "linear-gradient(135deg,#667eea,#764ba2)"
      }}
    >

      <div className="card shadow-lg border-0 p-4" style={{ width: "430px", borderRadius: "18px" }}>

        <h3 className="text-center fw-bold mb-3 text-primary">
           Bootstrap Todo
        </h3>

        {/* Todo count */}
        <div className="text-center mb-3">
          <span className="badge bg-primary">
            Toplam Todo: {todos.length}
          </span>
        </div>

        {/* Input area */}
        <div className="input-group mb-4">

          <input
            type="text"
            className="form-control shadow-sm"
            placeholder="Yeni görev ekle..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
          />

          <button
            className="btn btn-success"
            onClick={addTodo}
          >
            Ekle
          </button>

        </div>

        {todos.length === 0 && (
          <p className="text-center text-muted">
            Henüz todo yok 🙂
          </p>
        )}

        <ul className="list-group">

          {todos.map(todo => (

            <li
              key={todo.id}
              className="list-group-item d-flex justify-content-between align-items-center shadow-sm mb-2 rounded"
            >

              <div className="form-check">

                <input
                  type="checkbox"
                  className="form-check-input me-2"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                />

                <span
                  className={
                    todo.completed
                      ? "text-decoration-line-through text-muted"
                      : "fw-medium"
                  }
                >
                  {todo.text}
                </span>

              </div>

              <button
                className="btn btn-outline-danger btn-sm"
                onClick={() => deleteTodo(todo.id)}
              >
                ✕
              </button>

            </li>

          ))}

        </ul>

      </div>

    </div>
  );
}

export default App;
/*card
list-group
btn btn-success
input-group
card yapısı kullanıldı.
*/