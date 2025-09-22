"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CrearPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    image: "",
    birthDate: "",
    description: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      const res = await fetch("/api/authors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("No se pudo crear el autor");

  
      
      router.push("/authors");
    } catch (e: unknown) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError("Error desconocido");
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="p-6 max-w-md space-y-3">
      <h1 className="text-xl font-semibold">Crear autor</h1>
      <form onSubmit={submit} className="space-y-3">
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
        <button className="px-4 py-2 border rounded" disabled={saving}>
          {saving ? "Guardando..." : "Crear"}
        </button>
      </form>
      {error && <p className="text-red-600">{error}</p>}
    </main>
  );
}
