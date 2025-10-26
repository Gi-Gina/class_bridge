"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Home,
  User,
  BookOpen,
  PlusCircle,
  Megaphone,
  Settings,
  LogOut,
} from "lucide-react";
import AddClass from "./addClass/page";
import Profile from "./profile/page";
import MyClasses from "./myClasses/page";
import Promotion from "./promotion/page";


export default function SchoolDashboard() {
  const router = useRouter();
  const [activePage, setActivePage] = useState("dashboard");

  const menuItems = [
    { key: "dashboard", label: "Dashboard", icon: Home },
    { key: "profile", label: "School Profile", icon: User },
    { key: "myClasses", label: "My Classes", icon: BookOpen },
    { key: "addClass", label: "Add Class", icon: PlusCircle },
    { key: "promotion", label: "Promotion", icon: Megaphone },
    { key: "settings", label: "Settings", icon: Settings },
  ];


  const renderContent = () => {
    switch (activePage) {
      case "dashboard":
        return (
          <div>
            <h2 className="text-2xl font-semibold mb-4 text-black">
              Welcome back to your Dashboard 🎓
            </h2>
            <p className="text-gray-600 mb-6">
              Manage your school profile, create classes, and reach more
              students easily.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-blue-100 p-6 rounded-xl shadow hover:shadow-lg transition">
                <h3 className="font-semibold mb-2 text-blue-800">
                  Complete Your School Profile
                </h3>
                <p className="text-sm text-gray-700 mb-3">
                  Add details about your school to make it easier for students
                  to find you.
                </p>
                <button
                  onClick={() => setActivePage("profile")}
                  className="text-blue-600 font-medium hover:underline"
                >
                  Go to Profile →
                </button>
              </div>

              <div className="bg-green-100 p-6 rounded-xl shadow hover:shadow-lg transition">
                <h3 className="font-semibold mb-2 text-green-800">
                  Add New Class
                </h3>
                <p className="text-sm text-gray-700 mb-3">
                  Share your upcoming courses and get featured in ClassBridge
                  browse section.
                </p>
                <button
                  onClick={() => setActivePage("addClass")}
                  className="text-green-700 font-medium hover:underline"
                >
                  Add a Class →
                </button>
              </div>

              <div className="bg-yellow-100 p-6 rounded-xl shadow hover:shadow-lg transition">
                <h3 className="font-semibold mb-2 text-yellow-800">
                  Promote Your School
                </h3>
                <p className="text-sm text-gray-700 mb-3">
                  Boost your school visibility across Facebook and ClassBridge.
                </p>
                <button
                  onClick={() => setActivePage("promotion")}
                  className="text-yellow-700 font-medium hover:underline"
                >
                  Learn More →
                </button>
              </div>
            </div>
          </div>
        );

      case "profile":
        return (
          <div>
            <Profile />
          </div>
        );

      case "myClasses":
        return (
          <div>
            <MyClasses />
          </div>
        );

      case "addClass":
        return (
          <div>
            <AddClass />
          </div>
        );

      case "promotion":
        return (
          <div>
            <Promotion />
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-blue-700 text-white flex flex-col py-6 px-4">
        <h1
          className="text-2xl font-bold text-center mb-8 cursor-pointer"
          onClick={() => setActivePage("dashboard")}
        >
          Class<span className="text-yellow-400">Bridge</span>
        </h1>

        <nav className="flex-1">
          {menuItems.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActivePage(key)}
              className={`flex items-center w-full px-4 py-2 mb-2 rounded-md text-left hover:bg-blue-600 transition ${
                activePage === key ? "bg-blue-800" : ""
              }`}
            >
              <Icon className="w-5 h-5 mr-3" />
              {label}
            </button>
          ))}
        </nav>

        <button
          onClick={() => router.push("/")}
          className="flex items-center justify-center gap-2 mt-auto bg-red-500 hover:bg-red-600 py-2 rounded-md transition"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-8 ">{renderContent()}</main>
    </div>
  );
}
