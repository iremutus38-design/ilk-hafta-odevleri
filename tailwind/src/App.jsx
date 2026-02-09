import { useState } from "react";

function App() {

  const [todos, setTodos] = useState([
    { id: 1, text: "Tailwind Pratiği Yap", completed: false }
  ]);

  const [input, setInput] = useState("");

  // Todo ekle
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

  // Enter ile ekleme
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      addTodo();
    }
  };

  // Toggle completed
  const toggleTodo = (id) => {

    setTodos(
      todos.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  // Silme
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (

    // min-h-screen flex items-center justify-center ile hepsi ayrı ayrı utility class'larıyla tanımlandı.

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-200 via-purple-200 to-pink-200"> 

      {/* Glass Card */}
      <div className="w-full max-w-md bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-2xl">

        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
           Tailwind Todo
        </h2>

        {/* Input area */}
        <div className="flex gap-2 mb-6">

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Yeni görev..."
            className="flex-1 border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
          />

          <button
            onClick={addTodo}
            className="bg-purple-500 text-white px-5 rounded-xl hover:bg-purple-600 active:scale-95 transition"
          >
            Ekle
          </button>

        </div>

        {/* Empty state */}
        {todos.length === 0 && (
          <p className="text-center text-gray-500">
            Henüz todo yok 🚀
          </p>
        )}

        {/* Todo List */}
        <div className="space-y-3">

          {todos.map(todo => (

            <div
              key={todo.id}
              className="flex items-center justify-between p-4 bg-white rounded-xl shadow hover:shadow-lg transition"
            >

              <div className="flex items-center gap-3">

                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className="w-5 h-5 accent-purple-500"
                />

                <span
                  className={`
                    ${todo.completed
                      ? "line-through text-gray-400"
                      : "text-gray-700"}
                  `}
                >
                  {todo.text}
                </span>

              </div>

              <button
                onClick={() => deleteTodo(todo.id)}
                className="text-red-500 hover:text-red-700 font-semibold"
              >
                Sil
              </button>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default App;
/*bg-gradient-to-br
rounded-3xl
shadow-2xl
backdrop-blur-xl
ayrı ayrı tanımlamalar yapıldı.
*/