"use client";

import { useState, ChangeEvent, FormEvent } from "react";

interface SchoolProfile {
  schoolName: string;
  email: string;
  phone?: string;
  location?: string;
  description?: string;
  website?: string;
  facebook?: string;
  instagram?: string;
  tiktok?: string;
  logo?: File | null;
}

export default function Profile() {
  const [profile, setProfile] = useState<SchoolProfile>({
    schoolName: "Sunrise Learning Center",
    email: "school@example.com",
    phone: "",
    location: "",
    description: "",
    website: "",
    facebook: "",
    instagram: "",
    tiktok: "",
    logo: null,
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, files } = e.target as any;
    if (name === "logo" && files) {
      setProfile({ ...profile, logo: files[0] });
    } else {
      setProfile({ ...profile, [name]: value });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Handle API call to update profile here
    console.log("Profile updated:", profile);
    alert("Profile updated successfully!");
  };

  return (
    <div className=" h-full bg-gray-100 flex justify-center items-start">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full min-h-screen h-over">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
          School Profile
        </h1>

        <form className="space-y-4" onSubmit={handleSubmit}>

            <div>
            <label className="block text-gray-800 mb-1 text-sm ">School Logo</label>
            <input
              type="file"
              name="logo"
              accept="image/*"
              onChange={handleChange}
              className="w-full border-blue-700 "
            />
          </div>

        

          <div>
            <label className="block text-gray-800 mb-1 text-sm">School / Institute Name</label>
            <input
              type="text"
              name="schoolName"
              value={profile.schoolName}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none text-gray-800"
            />
          </div>

          <div>
            <label className="block text-gray-800 mb-1 text-sm">Email Address</label>
            <input
              type="email"
              name="email"
              value={profile.email}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none text-gray-800"
            />
          </div>

          <div>
            <label className="block text-gray-800 mb-1 text-sm">Phone Number</label>
            <input
              type="text"
              name="phone"
              value={profile.phone}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none  text-gray-800"
            />
          </div>

          <div>
            <label className="block text-gray-800 mb-1 text-sm">Location</label>
            <input
              type="text"
              name="location"
              value={profile.location}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none  text-gray-800"
            />
          </div>

          <div>
            <label className="block text-gray-800 mb-1 text-sm">Description</label>
            <textarea
              name="description"
              value={profile.description}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none  text-gray-800"
            />
          </div>

          <div>
            <label className="block text-gray-800 mb-1 text-sm">Website</label>
            <input
              type="text"
              name="website"
              value={profile.website}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none  text-gray-800"
            />
          </div>
            <div>
            <label className="block text-gray-800 mb-1 text-sm">Facebook</label>
            <input
              type="text"
              name="facebook"
              value={profile.facebook}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none  text-gray-800"
            />
          </div>
          <div>
            <label className="block text-gray-800 mb-1 text-sm">Instagram</label>
            <input
              type="text"
              name="instagram"
              value={profile.instagram}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none  text-gray-800"
            />
          </div>
          <div>
            <label className="block text-gray-800 mb-1 text-sm">TikTok</label>
            <input
              type="text"
              name="tiktok"
              value={profile.tiktok}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none  text-gray-800"
            />
          </div>
          <div>
            <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-800 text-white font-semibold py-2 rounded-md transition-all "
            >
                Update Profile
            </button>
          </div>
            
        </form>
      </div>
    </div>
  );
}
