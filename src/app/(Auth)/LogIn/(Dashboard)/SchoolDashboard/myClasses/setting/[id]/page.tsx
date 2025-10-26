"use client";

import { useEffect, useState, ChangeEvent, FormEvent } from "react";
import { useParams, useRouter } from "next/navigation";

interface ClassInfo {
  className: string;
  subject: string;
  gradeLevel: string;
  description: string;
  schoolName: string;
  startDate: string;
  endDate: string;
  days: string[];
  time: string;
  duration: string;
  capacity: number;
  level: string;
  prerequisites: string;
  price: number;
  paymentMethod: string;
  mode: string;
  location?: string;
  teacherName: string;
  teacherProfile?: string;
  teacherContact?: string;
  tags: string[];
  language: string;
  materialsProvided?: string;
  classImage?: File | null;
  discountType: string;
  discountValue: number;
}

export default function EditClassPage() {
  const { id } = useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [classData, setClassData] = useState<ClassInfo | null>(null);

  // --- Fetch existing class data ---
  useEffect(() => {
    if (!id) return;
    fetch(`/api/classes/${id}/`)
      .then((res) => res.json())
      .then((data) => {
        setClassData({
          ...data,
          days: Array.isArray(data.days)
            ? data.days
            : JSON.parse(data.days || "[]"),
          tags: Array.isArray(data.tags)
            ? data.tags
            : JSON.parse(data.tags || "[]"),
          discountType: data.discountType || "",
          discountValue: data.discountValue || 0,
          classImage: null, // file upload always reset
        });
      })
      .catch((err) => console.error("Failed to fetch class:", err))
      .finally(() => setLoading(false));
  }, [id]);

  // --- Handle input changes ---
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, files, type } = e.target as any;
    if (!classData) return;

    if (name === "classImage" && files) {
      setClassData({ ...classData, classImage: files[0] });
    } else if (name === "days") {
      const select = e.target as HTMLSelectElement;
      const options = Array.from(select.selectedOptions, (o) => o.value);
      setClassData({ ...classData, days: options });
    } else if (name === "tags") {
      const tagsArray = value ? value.split(",").map((t: string) => t.trim()) : [];
      setClassData({ ...classData, tags: tagsArray });
    } else if (type === "number") {
      setClassData({ ...classData, [name]: Number(value) });
    } else {
      setClassData({ ...classData, [name]: value });
    }
  };

  // --- Handle Update ---
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!classData) return;

    setSaving(true);
    const formData = new FormData();

    for (const key in classData) {
      const value = (classData as any)[key];
      if (key === "classImage" || (key === "location" && classData.mode !== "Offline"))
        continue;

      if (Array.isArray(value)) {
        formData.append(key, JSON.stringify(value));
      } else if (typeof value !== "undefined" && value !== null) {
        formData.append(key, value.toString());
      }
    }

    if (classData.classImage) formData.append("classImage", classData.classImage);

    try {
      const res = await fetch(`/api/classes/${id}/`, {
        method: "PUT",
        body: formData,
      });
      if (res.ok) {
        alert("Class updated successfully!");
        router.push("/my-classes");
      } else {
        console.error("Update failed:", await res.json());
        alert("Failed to update class.");
      }
    } catch (err) {
      console.error("Error:", err);
      alert("Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="text-center mt-10">Loading class info...</p>;
  if (!classData) return <p className="text-center mt-10 text-red-500">Class not found.</p>;

  // 🧱 FORM (same as AddClass)
  return (
    <div className="min-h-screen flex justify-center items-start">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full min-h-screen">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Edit Class
        </h1>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* reuse all input fields from AddClass but use value={classData.field} */}
          {/* you can paste the same JSX from AddClass below */}
          {/* example for one field: */}
          <div>
            <label className="block text-gray-800 mb-1 text-sm">Class Name</label>
            <input
              type="text"
              name="className"
              value={classData.className}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

          {/* ... copy remaining fields from AddClass here ... */}

          <button
            type="submit"
            disabled={saving}
            className="w-full bg-blue-600 hover:bg-blue-800 text-white font-semibold py-2 rounded-md transition-all"
          >
            {saving ? "Saving..." : "Update Class"}
          </button>
        </form>
      </div>
    </div>
  );
}
