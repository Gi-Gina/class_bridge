"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import { useRouter } from "next/navigation";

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
  discountValue: Number;
}

export default function AddClass() {
  const router = useRouter(); // Initialize router for navigation
  const [loading, setLoading] = useState(false); // State for submission status
  const [classData, setClassData] = useState<ClassInfo>({
    className: "",
    subject: "",
    gradeLevel: "",
    description: "",
    schoolName: "",
    startDate: "",
    endDate: "",
    days: [],
    time: "",
    duration: "",
    capacity: 0,
    level: "",
    prerequisites: "",
    price: 0,
    paymentMethod: "",
    mode: "",
    location: "",
    teacherName: "",
    teacherProfile: "",
    teacherContact: "",
    tags: [],
    language: "",
    materialsProvided: "",
    classImage: null,
    discountType:"",
    discountValue:0,
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, files, type } = e.target as any;

    if (name === "classImage" && files) {
      setClassData({ ...classData, classImage: files[0] });
    } else if (name === "days") {
      const select = e.target as HTMLSelectElement;
      const options = Array.from(select.selectedOptions, (option) => option.value);
      setClassData({ ...classData, days: options });
    } else if (name === "tags") {
      // Allow the input to be empty, which is fine
      const tagsArray = value ? value.split(",").map((tag: string) => tag.trim()) : [];
      setClassData({ ...classData, tags: tagsArray });
    } else if (type === "number") {
      setClassData({ ...classData, [name]: Number(value) });
    } else {
      setClassData({ ...classData, [name]: value });
    }
  };
  // --- API SUBMISSION LOGIC ---
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();

    // 1. Append all text/number/array fields to FormData
    for (const key in classData) {
        const value = (classData as any)[key];
        
        // Skip file for now (handled separately) and empty location
        if (key === 'classImage' || (key === 'location' && classData.mode !== 'Offline')) {
            continue;
        }

        if (Array.isArray(value)) {
            // DRF expects a list of values, often sent as separate keys or a JSON string.
            // Sending as a comma-separated string is a common workaround if DRF isn't expecting a list of keys.
            // For robustness, you might stringify it or append multiple times depending on your DRF setup.
            // Using JSON.stringify here is safer for complex types or lists.
            formData.append(key, JSON.stringify(value));
        } else if (typeof value !== 'undefined' && value !== null) {
            // Append all other non-file values
            formData.append(key, value.toString());
        }
    }
    
    // 2. Append the file separately
    if (classData.classImage) {
        formData.append("classImage", classData.classImage);
    }

    try {
        const response = await fetch("/api/classes/", { // **Your Django REST API Endpoint**
            method: "POST",
            // IMPORTANT: Do NOT set 'Content-Type': 'application/json' when using FormData
            // The browser sets the correct 'multipart/form-data' header boundary automatically.
            body: formData,
        });
        if (response.ok) {
            // Optionally, get the created class data back
            const newClass = await response.json();
            console.log("New Class Added Successfully:", newClass);
            alert(`Class "${newClass.className}" added successfully!`);
            
            // Redirect to the classes list page or the new class's detail page
            router.push("/my-classes"); // Assuming /my-classes is the page from the previous request
        } else {
            // Handle API validation errors
            const errorData = await response.json();
            console.error("API Submission Error:", errorData);
            alert("Failed to add class. Check console for details.");
        }
    } catch (error) {
        console.error("Network or Fetch Error:", error);
        alert("An unexpected error occurred. Please try again.");
    } finally {
        setLoading(false);
    }
  };
  // ---------------------------------

  return (
    <div className="min-h-screen flex justify-center items-start ">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full min-h-screen h-over">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Add New Class
        </h1>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Basic Info */}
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

          <div>
            <label className="block text-gray-800 mb-1 text-sm">Subject</label>
            <input
              type="text"
              name="subject"
              value={classData.subject}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-800 mb-1 text-sm">Grade Level</label>
            <input
              type="text"
              name="gradeLevel"
              value={classData.gradeLevel}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-800 mb-1 text-sm">Description</label>
            <textarea
              name="description"
              value={classData.description}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

          {/* Schedule */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-800 mb-1 text-sm">Start Date</label>
              <input
                type="date"
                name="startDate"
                value={classData.startDate}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-800 mb-1 text-sm">End Date</label>
              <input
                type="date"
                name="endDate"
                value={classData.endDate}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-800 mb-1 text-sm">Days</label>
            <select
              name="days"
              multiple
              value={classData.days}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
            >
              <option value="Monday">Monday</option>
              <option value="Tuesday">Tuesday</option>
              <option value="Wednesday">Wednesday</option>
              <option value="Thursday">Thursday</option>
              <option value="Friday">Friday</option>
              <option value="Saturday">Saturday</option>
              <option value="Sunday">Sunday</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-800 mb-1 text-sm">Time</label>
              <input
                type="time"
                name="time"
                value={classData.time}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-800 mb-1 text-sm">Duration (e.g., 1h)</label>
              <input
                type="text"
                name="duration"
                value={classData.duration}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Class Details */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-800 mb-1 text-sm">Capacity</label>
              <input
                type="number"
                name="capacity"
                value={classData.capacity}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-800 mb-1 text-sm">Level</label>
              <select
                name="level"
                value={classData.level}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
              >
                <option value="">Select level</option>
                <option value="Beginner">Beginner</option>
                <option value="Elementary">Elementary</option>
                <option value="Pre-Intermediate">Pre-Intermediate</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Upper-Intermediate">Upper-Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-gray-800 mb-1 text-sm">Prerequisites</label>
            <input
              type="text"
              name="prerequisites"
              value={classData.prerequisites}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

          {/* Pricing */}
            <div className="grid grid-cols-2 gap-4">
            <div>
                <label className="block text-gray-800 mb-1 text-sm">Price (USD)</label>
                <input
                type="number"
                name="price"
                value={classData.price}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                />
            </div>


            </div>

            {/* Discount Section */}
            <div className="mt-4 grid grid-cols-3 gap-4">
            <div>
                <label className="block text-gray-800 mb-1 text-sm">Discount Type (optional)</label>
                <select
                name="discountType"
                value={(classData as any).discountType || ""}
                onChange={(e) =>
                    setClassData({ ...classData, discountType: e.target.value })
                }
                className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                >
                <option value="">None</option>
                <option value="amount">Amount</option>
                <option value="percentage">Percentage</option>
                </select>
            </div>

            {(classData as any).discountType && (
                <div>
                <label className="block text-gray-800 mb-1 text-sm">
                    {classData.discountType === "amount"
                    ? "Discount Amount (USD)"
                    : "Discount (%)"}
                </label>
                <input
                    type="number"
                    name="discountValue"
                    value={(classData as any).discountValue || ""}
                    onChange={(e) =>
                    setClassData({
                        ...classData,
                        discountValue: Number(e.target.value),
                    })
                    }
                    className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                />
                </div>
            )}

            {/* Final Price */}
            <div>
                <label className="block text-gray-800 mb-1 text-sm">Final Price (USD)</label>
                <input
                type="text"
                value={
                    (() => {
                    const price = classData.price || 0;
                    const discountValue = (classData as any).discountValue || 0;
                    const discountType = (classData as any).discountType || "";

                    if (discountType === "amount") {
                        return price - discountValue > 0
                        ? (price - discountValue).toFixed(2)
                        : "0.00";
                    } else if (discountType === "percentage") {
                        const discounted =
                        price - (price * discountValue) / 100;
                        return discounted > 0 ? discounted.toFixed(2) : "0.00";
                    } else {
                        return price.toFixed(2);
                    }
                    })()
                }
                readOnly
                className="w-full border border-gray-200 bg-gray-100 rounded-md p-2"
                />
            </div>
            </div>

          {/* Mode & Location */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-800 mb-1 text-sm">Mode</label>
              <select
                name="mode"
                value={classData.mode}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
              >
                <option value="">Select mode</option>
                <option value="Online">Online</option>
                <option value="Offline">Offline</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>
            {classData.mode === "Offline" && (
              <div>
                <label className="block text-gray-800 mb-1 text-sm">Location</label>
                <input
                  type="text"
                  name="location"
                  value={classData.location}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                />
              </div>
            )}
          </div>

          {/* Teacher Info */}
          <div>
            <label className="block text-gray-800 mb-1 text-sm">Teacher Name</label>
            <input
              type="text"
              name="teacherName"
              value={classData.teacherName}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-gray-800 mb-1 text-sm">Teacher Profile (optional)</label>
            <input
              type="text"
              name="teacherProfile"
              value={classData.teacherProfile}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-gray-800 mb-1 text-sm">Teacher Contact (optional)</label>
            <input
              type="text"
              name="teacherContact"
              value={classData.teacherContact}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

          {/* Tags, Language, Materials */}
          <div>
            <label className="block text-gray-800 mb-1 text-sm">Tags (comma separated)</label>
            <input
              type="text"
              name="tags"
              value={classData.tags.join(", ")}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-800 mb-1 text-sm">Language</label>
            <input
              type="text"
              name="language"
              value={classData.language}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-800 mb-1 text-sm">Materials Provided (optional)</label>
            <input
              type="text"
              name="materialsProvided"
              value={classData.materialsProvided}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-800 text-white font-semibold py-2 rounded-md transition-all"
          >
            Add Class
          </button>
        </form>
     
    </div>
  </div>
  );
}
