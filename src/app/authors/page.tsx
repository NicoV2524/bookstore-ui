"use client";
import { useEffect, useState } from "react";

type Author = {
  id: number;
  name: string;
  image: string;
  description: string;
  birthDate: string;
};

export default function AuthorsPage() {
  const [authors, setAuthors] = useState<Author[]>([]);
  const [error, setError] = useState<string | null>(null);

  const [editing, setEditing] = useState<Author | null>(null);
  const [form, setForm] = useState({
    name: "",
    image: "",
    birthDate: "",
    description: "",
  });

  //Eliminar
  const [deletingId, setDeletingId] = useState<number | null>(null);

  //Invocar API
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/authors", { cache: "no-store" });
        if (!res.ok) throw new Error("No se pudo cargar autores");
        const data = await res.json();
        setAuthors(data);
      } catch (e: unknown) {
        if (e instanceof Error) setError(e.message);
        else setError("Error desconocido");
      }
    })();
  }, []);

  //Editar
  const startEdit = (a: Author) => {
    setEditing(a);
    setForm({
      name: a.name,
      image: a.image,
      birthDate: a.birthDate?.slice(0, 10) ?? "",
      description: a.description,
    });
    setError(null);
  };

  const saveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setError(null);
    try {
      const res = await fetch(`/api/authors/${editing.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("No se pudo actualizar el autor");
      const updated: Author = await res.json();
      setAuthors(prev => prev.map(x => (x.id === editing.id ? updated : x)));
      setEditing(null);
    } catch (e: unknown) {
      if (e instanceof Error) setError(e.message);
      else setError("Error desconocido");
    }
  };
  const cancelEdit = () => setEditing(null);

  //Eliminar
  const deleteAuthor = async (id: number) => {
    const ok = confirm("¿Seguro que deseas eliminar este autor?");
    if (!ok) return;

    setDeletingId(id);
    setError(null);
    try {
      const res = await fetch(`/api/authors/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("No se pudo eliminar el autor");
      setAuthors(prev => prev.filter(a => a.id !== id));
      if (editing?.id === id) setEditing(null);
    } catch (e: unknown) {
      if (e instanceof Error) setError(e.message);
      else setError("Error desconocido");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <main className="p-6 space-y-4">
      <h1 className="text-xl font-bold">Autores</h1>
      {error && <p className="text-red-600">{error}</p>}

      <ul className="space-y-2">
        {authors.map(a => (
          <li key={a.id} className="border rounded p-3 flex items-start gap-3">
            <img src={a.image} alt={a.name} className="w-12 h-12 object-cover rounded" />
            <div className="flex-1">
              <div className="font-semibold">{a.name}</div>
              <div className="text-sm opacity-80">Descripción: {a.description}</div>
              <div className="text-xs opacity-60">Fecha de Nacimiento: {a.birthDate?.slice(0,10)}</div>
            </div>
            <div className="flex gap-2">
              <button
                className="px-3 py-1 border rounded"
                onClick={() => startEdit(a)}
              >
                Editar
              </button>
              <button
                className="px-3 py-1 border rounded"
                onClick={() => deleteAuthor(a.id)}
                disabled={deletingId === a.id}
                aria-busy={deletingId === a.id}
              >
                {deletingId === a.id ? "Eliminando..." : "Eliminar"}
              </button>
            </div>
          </li>
        ))}
      </ul>

      {authors.length === 0 && (
        <p className="opacity-70">No hay autores</p>
      )}

      {editing && (
        <form onSubmit={saveEdit} className="border rounded p-4 space-y-3 mt-6 max-w-md">
          <h2 className="font-semibold">Editar autor</h2>
          <input
            className="w-full border p-2"
            placeholder="Nombre"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            className="w-full border p-2"
            placeholder="Imagen (URL)"
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
          />
          <input
            className="w-full border p-2"
            type="date"
            value={form.birthDate}
            onChange={(e) => setForm({ ...form, birthDate: e.target.value })}
          />
          <textarea
            className="w-full border p-2"
            placeholder="Descripción"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <div className="flex gap-2">
            <button className="px-4 py-2 border rounded" type="submit">
              Guardar
            </button>
            <button
              className="px-4 py-2 border rounded"
              type="button"
              onClick={cancelEdit}
            >
              Cancelar
            </button>
          </div>
        </form>
      )}
    </main>
  );
}






