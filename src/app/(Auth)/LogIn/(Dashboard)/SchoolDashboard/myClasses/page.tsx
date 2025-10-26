"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface ClassItem {
  id: number;
  className: string;
  subject: string;
  gradeLevel: string;
  description: string;
  schoolName: string;
  schoolLogo?: string;
  startDate: string;
  endDate: string;
  days: string[];
  time: string;
  level: string;
  price: number;
  mode: string;
  location?: string;
  teacherName: string;
  tags: string[];
  language: string;
}

export default function MyClasses() {
  const router = useRouter();
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/classes/") // replace with your Django REST API endpoint
      .then((res) => res.json())
      .then((data) => {
        setClasses(data);
        setLoading(false);
      })
      .catch((err) => console.error(err));
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this class?")) return;

    try {
      await fetch(`/api/classes/${id}/`, { method: "DELETE" });
      setClasses(classes.filter((cls) => cls.id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  const handleEdit = (id: number) => {
    router.push(`/setting/${id}`); // Navigate to setting page
  };

  if (loading) return <p className="text-center mt-10">Loading classes...</p>;

  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">My Classes</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {classes.map((cls) => (
          <div key={cls.id} className="bg-white p-4 rounded-2xl shadow-md">
            <div className="flex items-center mb-3">
              {cls.schoolLogo && (
                <img
                  src={cls.schoolLogo}
                  alt={cls.schoolName}
                  className="w-12 h-12 rounded-full mr-3 object-cover"
                />
              )}
              <h2 className="font-semibold text-lg">{cls.className}</h2>
            </div>

            <p className="text-sm text-gray-600 mb-1">
              <strong>Subject:</strong> {cls.subject}
            </p>
            <p className="text-sm text-gray-600 mb-1">
              <strong>Grade Level:</strong> {cls.gradeLevel}
            </p>
            <p className="text-sm text-gray-600 mb-1">
              <strong>Teacher:</strong> {cls.teacherName}
            </p>
            <p className="text-sm text-gray-600 mb-1">
              <strong>Schedule:</strong> {cls.days.join(", ")} at {cls.time}
            </p>
            <p className="text-sm text-gray-600 mb-1">
              <strong>Mode:</strong> {cls.mode} {cls.mode === "Offline" && `- ${cls.location}`}
            </p>
            <p className="text-sm text-gray-600 mb-2">
              <strong>Price:</strong> ${cls.price}
            </p>

            <div className="flex justify-between mt-3">
              <button
                onClick={() => handleEdit(cls.id)}
                className="px-3 py-1 bg-yellow-400 rounded-md hover:bg-yellow-500 text-white text-sm"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(cls.id)}
                className="px-3 py-1 bg-red-500 rounded-md hover:bg-red-600 text-white text-sm"
              >
                Delete
              </button>
              <button
                onClick={() => router.push(`/check-school/${cls.schoolName}`)}
                className="px-3 py-1 bg-blue-600 rounded-md hover:bg-blue-700 text-white text-sm"
              >
                Check School
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
