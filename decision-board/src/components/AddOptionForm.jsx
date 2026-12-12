import { useState } from "react";

function AddOptionForm({ existingOptions, onAdd }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = text.trim();

    if (!trimmed) {
      setError("Seçim mətni boş ola bilməz.");
      return;
    }

    const isDuplicate = existingOptions.some(
      (opt) => opt.text.toLowerCase() === trimmed.toLowerCase(),
    );
    if (isDuplicate) {
      setError("Bu seçim artıq mövcuddur.");
      return;
    }

    onAdd(trimmed);
    setText("");
    setError("");
  };
  return (
    <form onSubmit={handleSubmit} className="mt-5">
      <div className="flex gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (error) setError("");
          }}
          placeholder="Add an option..."
          className="flex-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
        />
        <button
          type="submit"
          className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          Add
        </button>
      </div>
      {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
    </form>
  );
}

export default AddOptionForm;
