import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/hamo")
      .then((res) => res.json())
      .then((data) => {
        setMessage(data.message);
      });
  }, []);

  return (
    <>
      <h1 className="text-3xl font-bold underline text-red-500">{message}</h1>
    </>
  );
}

export default App;
