"use client";

import { useState } from "react";
import { addPdf, getClassroomByJoinCode, getPdfs } from "@/lib/local-store";

export default function StudentPage() {
  const [joinCode, setJoinCode] = useState("");
  const [classroom, setClassroom] = useState(null);
  const [pdfs, setPdfs] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleJoinClass = async (e) => {
    e.preventDefault();
    if (!joinCode.trim()) return;

    try {
      setIsSubmitting(true);
      setErrorMsg("");
      setClassroom(null);
      setPdfs([]);

      const joinedClass = getClassroomByJoinCode(joinCode.trim());
      if (!joinedClass) {
        throw new Error("Invalid join code");
      }

      setClassroom(joinedClass);
      setPdfs(getPdfs(joinedClass.id));

    } catch (err) {
      console.error(err);
      setErrorMsg(err.message || "Invalid join code");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow w-full flex flex-col justify-center">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-100 overflow-hidden transition-all duration-300">
        
        {/* Top Accent Header */}
        <div className="bg-blue-600 px-8 py-8 text-center text-white">
          <span className="text-4xl">🎓</span>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-2">
            {classroom ? `Welcome to ${classroom.name}` : "Join Your Class"}
          </h1>
          <p className="text-blue-100 text-sm mt-1">
            {classroom
              ? "Access shared materials and resource PDFs below."
              : "Enter the 6-digit code shared by your teacher to get started."}
          </p>
        </div>

        {/* Inner Content */}
        <div className="p-8 sm:p-12">
          
          {/* Error Message */}
          {errorMsg && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-2xl text-center text-sm font-semibold">
              ⚠️ {errorMsg}
            </div>
          )}

          {!classroom ? (
            /* Join Form */
            <form onSubmit={handleJoinClass} className="flex flex-col items-center gap-6">
              <div className="w-full max-w-sm">
                <input
                  type="text"
                  maxLength={6}
                  placeholder="Enter 6-Digit Code"
                  value={joinCode}
                  onChange={(e) => setJoinCode(e.target.value.replace(/[^a-zA-Z0-9]/g, ""))}
                  required
                  className="w-full text-center px-4 py-4 rounded-2xl border-2 border-slate-200 text-2xl font-bold uppercase tracking-widest text-slate-800 placeholder-slate-300 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-200"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting || joinCode.length < 6}
                className="w-full max-w-sm py-4 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-100 disabled:text-slate-400 text-white font-bold rounded-2xl shadow-lg shadow-blue-500/10 hover:shadow-blue-500/25 transition-all duration-200 flex items-center justify-center gap-2 text-base"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Joining...
                  </>
                ) : (
                  "Join Class"
                )}
              </button>
            </form>
          ) : (
            /* Classroom Content & PDFs list */
            <div>
              <div className="mb-6 pb-6 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900">Shared Documents</h2>
                <span className="text-xs bg-blue-50 text-blue-700 px-3 py-1 rounded-full font-bold">
                  {pdfs.length} files
                </span>
              </div>

              {pdfs.length === 0 ? (
                <div className="text-center py-16 text-slate-500 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                  <span className="text-4xl">📭</span>
                  <p className="mt-4 text-base font-semibold text-slate-700">No documents shared by teacher yet.</p>
                  <p className="text-slate-400 text-xs mt-1">Check back later for syllabus, notes, or homework PDFs.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {pdfs.map((pdf) => (
                    <div
                      key={pdf.id}
                      className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-200/60 hover:border-blue-200 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0 pr-2">
                        <span className="text-3xl flex-shrink-0">📄</span>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-slate-800 truncate" title={pdf.file_name}>
                            {pdf.file_name}
                          </p>
                          <span className="text-[10px] text-slate-400">
                            Shared on {new Date(pdf.uploaded_at).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      <a
                        href={pdf.file_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-white border border-slate-200 hover:border-blue-500 hover:text-blue-600 text-slate-700 font-bold rounded-xl text-xs transition-colors shadow-sm flex-shrink-0"
                      >
                        View
                      </a>
                    </div>
                  ))}
                </div>
              )}

              {/* Leave classroom and join another link */}
              <div className="mt-8 text-center">
                <button
                  onClick={() => {
                    setClassroom(null);
                    setPdfs([]);
                    setJoinCode("");
                  }}
                  className="text-sm font-semibold text-slate-400 hover:text-blue-600 transition-colors duration-150"
                >
                  ← Join a different classroom
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
