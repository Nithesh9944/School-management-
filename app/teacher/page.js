"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { createClassroom, getClassrooms } from "@/lib/local-store";

export default function TeacherDashboard() {
  const [classrooms, setClassrooms] = useState([]);
  const [className, setClassName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch all classrooms
  const fetchClassrooms = () => {
    setIsLoading(true);
    setClassrooms(getClassrooms());
    setIsLoading(false);
  };

  useEffect(() => {
    fetchClassrooms();
  }, []);

  // Handle classroom creation
  const handleCreateClass = async (e) => {
    e.preventDefault();
    if (!className.trim()) return;

    try {
      setIsSubmitting(true);
      setError("");
      createClassroom(className);

      setClassName("");
      fetchClassrooms();
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to create classroom. Try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-grow w-full">
      <div className="flex flex-col gap-8">
        
        {/* Header */}
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Teacher Dashboard</h1>
          <p className="text-slate-500 mt-1">Manage your virtual classrooms and track performance.</p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm font-medium">
            ⚠️ {error}
          </div>
        )}

        {/* Create Classroom Section */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Create a New Classroom</h2>
          <form onSubmit={handleCreateClass} className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              placeholder="e.g., Physics 101, Grade 10 Math"
              value={className}
              onChange={(e) => setClassName(e.target.value)}
              required
              className="flex-grow px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 transition-all duration-200"
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 min-w-[150px]"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Creating...
                </>
              ) : (
                "Create Class"
              )}
            </button>
          </form>
        </div>

        {/* Classrooms List Section */}
        <div>
          <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            Your Classrooms
            <span className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full font-semibold">
              {classrooms.length}
            </span>
          </h2>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div key={n} className="bg-white p-6 rounded-2xl border border-slate-200 animate-pulse h-40 flex flex-col justify-between">
                  <div className="h-6 bg-slate-200 rounded w-2/3"></div>
                  <div className="h-4 bg-slate-200 rounded w-1/2"></div>
                  <div className="h-10 bg-slate-200 rounded w-full"></div>
                </div>
              ))}
            </div>
          ) : classrooms.length === 0 ? (
            <div className="text-center py-16 bg-slate-50 border border-dashed border-slate-300 rounded-2xl">
              <span className="text-4xl">🏫</span>
              <h3 className="text-lg font-bold text-slate-800 mt-4">No classrooms created yet</h3>
              <p className="text-slate-500 mt-1 max-w-sm mx-auto">Use the input form above to set up your first online class and share join codes with your students.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {classrooms.map((classroom) => (
                <div
                  key={classroom.id}
                  className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-100 transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 truncate">{classroom.name}</h3>
                    <div className="mt-3 flex items-center justify-between bg-blue-50 px-3.5 py-2 rounded-xl border border-blue-100/50">
                      <span className="text-xs font-semibold text-blue-700 uppercase tracking-wide">Join Code:</span>
                      <code className="text-sm font-bold text-blue-800 bg-white px-2 py-0.5 rounded border border-blue-200/40 select-all">
                        {classroom.join_code}
                      </code>
                    </div>
                  </div>
                  <div className="mt-6">
                    <Link
                      href={`/teacher/${classroom.id}`}
                      className="block w-full text-center px-4 py-2.5 bg-slate-900 hover:bg-blue-600 text-white font-semibold rounded-xl transition-colors duration-200"
                    >
                      Open Class
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
