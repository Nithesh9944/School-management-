"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div className="flex-grow flex flex-col justify-center bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.16),_transparent_35%),linear-gradient(180deg,_#f8fafc_0%,_#eef2ff_45%,_#ffffff_100%)]">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-slate-900 text-white mb-6 shadow-lg shadow-slate-900/10">
          <span>Offline classroom demo</span>
          <span className="h-1 w-1 rounded-full bg-blue-400"></span>
          <span>No database required</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-950 tracking-tight mb-6 max-w-4xl">
          Connect Your <span className="text-blue-600">Classroom</span> with local storage only
        </h1>

        <p className="max-w-2xl text-lg sm:text-xl text-slate-600 mb-10 leading-relaxed">
          EduClass is now a sample offline web app. Create classrooms, add students, and share PDFs entirely in the browser with data saved locally on this device.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 w-full max-w-md justify-center mb-16">
          <Link
            href="/teacher"
            className="flex-1 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-blue-500/35 transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 text-center"
          >
            I am a Teacher 👨‍🏫
          </Link>
          <Link
            href="/student"
            className="flex-1 px-8 py-4 bg-white hover:bg-slate-50 text-blue-600 font-bold rounded-xl border-2 border-blue-600/20 hover:border-blue-600/40 shadow-sm transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 text-center"
          >
            I am a Student 🎓
          </Link>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mt-10">
          <div className="bg-white/80 backdrop-blur p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-blue-100 transition-all duration-200 text-left group">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-200">
              🏫
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Create Classes</h3>
            <p className="text-slate-600 leading-relaxed">
              Teachers can set up new classrooms instantly. Get a unique 6-digit access code for students to join securely.
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-blue-100 transition-all duration-200 text-left group">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-200">
              📄
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Share PDFs</h3>
            <p className="text-slate-600 leading-relaxed">
              Distribute syllabus, notes, homework assignments, and readings directly to students as downloadable PDF files.
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-blue-100 transition-all duration-200 text-left group">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-200">
              📊
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Track Students</h3>
            <p className="text-slate-600 leading-relaxed">
              Log students with details like age, 10th marks, and 12th marks to monitor academic profiles in a simple list.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
