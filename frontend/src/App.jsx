import { useState, useEffect } from "react";

export default function App() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("/posts")
      .then(res => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(setData)
      .catch(() => alert("Error 500: Fallo la API"));
  }, []);

  const filtered = data.filter(user =>
    user.Usuario.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="p-6 grid gap-4">
      <h1 className="text-2xl font-bold">Posts por Usuario</h1>

      <input
        className="border rounded-lg p-2 w-full"
        placeholder="Buscar usuario..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <div className="overflow-x-auto rounded-2xl shadow-md">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="p-3">Usuario</th>
              <th className="p-3">Cantidad de Posts</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(user => (
              <tr key={user.Usuario} className="border-b">
                <td className="p-3">{user.Usuario}</td>
                <td className="p-3">{user["Cantidad de Posts"]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
