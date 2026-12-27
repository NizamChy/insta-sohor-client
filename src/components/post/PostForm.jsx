/* eslint-disable react/prop-types */
import { useState } from "react";
import { CATEGORIES } from "../../constants/categories";

const Field = ({ label, wide, children }) => (
  <label className={`form-control ${wide ? "md:col-span-2" : ""}`}>
    <span className="mb-1 text-sm font-semibold">{label}</span>
    {children}
  </label>
);

// Used for a new post and for editing one. The limits match the server's.
const PostForm = ({ initial = {}, submitLabel, onSubmit }) => {
  const [saving, setSaving] = useState(false);
  const [image, setImage] = useState(initial.image || "");

  const handleSubmit = async (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    setSaving(true);
    try {
      await onSubmit(values);
    } finally {
      setSaving(false);
    }
  };

  // An old post may carry a category that is no longer offered: keep it selectable.
  const categories =
    initial.category && !CATEGORIES.includes(initial.category)
      ? [initial.category, ...CATEGORIES]
      : CATEGORIES;

  return (
    <form onSubmit={handleSubmit} className="card-surface grid gap-4 p-4 md:grid-cols-2 md:p-6">
      <Field label="Title" wide>
        <input name="title" required maxLength={200} defaultValue={initial.title} placeholder="Give your post a title" className="input input-bordered w-full" />
      </Field>
      <Field label="Image link">
        <input name="image" type="url" required maxLength={2000} value={image} onChange={(e) => setImage(e.target.value)} placeholder="https://..." className="input input-bordered w-full" />
      </Field>
      <Field label="Category">
        <select name="category" defaultValue={initial.category} className="select select-bordered w-full">
          {categories.map((category) => (
            <option key={category}>{category}</option>
          ))}
        </select>
      </Field>
      {image && (
        <img
          key={image}
          src={image}
          alt="Preview of the linked image"
          onError={(e) => (e.currentTarget.style.display = "none")}
          className="max-h-64 w-full rounded-lg bg-gray-100 object-contain md:col-span-2"
        />
      )}
      <Field label="Short summary" wide>
        <textarea name="descriptionSummary" required maxLength={1000} rows={2} defaultValue={initial.descriptionSummary} placeholder="One or two lines shown on the card" className="textarea textarea-bordered w-full text-base" />
      </Field>
      <Field label="Full description" wide>
        <textarea name="descriptionDetail" required maxLength={20000} rows={6} defaultValue={initial.descriptionDetail} placeholder="Write the whole story" className="textarea textarea-bordered w-full text-base" />
      </Field>
      <div className="flex justify-end md:col-span-2">
        <button type="submit" disabled={saving} className="btn btn-brand w-full sm:w-40">
          {saving ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
};

export default PostForm;
