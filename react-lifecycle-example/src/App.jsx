import { useEffect, useState } from "react";

function App() {
  const [show, setShow] = useState(true);

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={() => setShow(!show)}>
        Component Göster / Gizle
      </button>

      <hr />

      {show && <Counter />}
    </div>
  );
}

function Counter() {
  const [count, setCount] = useState(0);

  // MOUNT + UNMOUNT
  useEffect(() => {
    console.log("Component ekrana geldi");

    return () => {
      console.log("Component ekrandan kaldırıldı");
    };
  }, []);

  // UPDATE
  useEffect(() => {
    console.log("Count değişti:", count);
  }, [count]);

  return (
    <div>
      <h2>Sayaç: {count}</h2>
      <button onClick={() => setCount(count + 1)}>
        Arttır
      </button>
    </div>
  );
}

export default App;
