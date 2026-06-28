"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { addPdf, addStudent, getClassroomById, getPdfs, getStudents } from "@/lib/local-store";

export default function ClassroomDetail({ params }) {
  const classroomId = params.id;

  const [classroom, setClassroom] = useState(null);
  const [students, setStudents] = useState([]);
  const [pdfs, setPdfs] = useState([]);
  
  // Student form state
  const [studentName, setStudentName] = useState("");
  const [studentAge, setStudentAge] = useState("");
  const [marks10th, setMarks10th] = useState("");
  const [marks12th, setMarks12th] = useState("");
  
  // PDF upload state
  const [pdfFile, setPdfFile] = useState(null);
  
  // Loading & error states
  const [loadingClassroom, setLoadingClassroom] = useState(true);
  const [submittingStudent, setSubmittingStudent] = useState(false);
  const [uploadingPdf, setUploadingPdf] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Copy join code helper
  const [copied, setCopied] = useState(false);
  const handleCopyCode = (code) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Fetch classroom details, students, and PDFs
  const fetchData = useCallback(async () => {
    try {
      setLoadingClassroom(true);
      setErrorMsg("");

      const currentClass = getClassroomById(classroomId);
      if (!currentClass) {
        throw new Error("Classroom not found");
      }
      setClassroom(currentClass);

      setStudents(getStudents(classroomId));
      setPdfs(getPdfs(classroomId));

    } catch (err) {
      console.error(err);
      setErrorMsg(err.message || "An error occurred while loading classroom data.");
    } finally {
      setLoadingClassroom(false);
    }
  }, [classroomId]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Handle Add Student
  const handleAddStudent = async (e) => {
    e.preventDefault();
    if (!studentName.trim()) return;

    try {
      setSubmittingStudent(true);
      setErrorMsg("");
      setSuccessMsg("");

      addStudent(classroomId, {
        name: studentName,
        age: studentAge || null,
        marks_10th: marks10th || null,
        marks_12th: marks12th || null,
      });

      // Reset form
      setStudentName("");
      setStudentAge("");
      setMarks10th("");
      setMarks12th("");
      setSuccessMsg("Student added successfully!");

      // Refresh student list
      setStudents(getStudents(classroomId));
    } catch (err) {
      console.error(err);
      setErrorMsg(err.message || "Failed to add student.");
    } finally {
      setSubmittingStudent(false);
    }
  };

  // Handle PDF Upload
  const handleUploadPdf = async (e) => {
    e.preventDefault();
    if (!pdfFile) return;

    try {
      setUploadingPdf(true);
      setErrorMsg("");
      setSuccessMsg("");

      const fileUrl = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error("Failed to read PDF file"));
        reader.readAsDataURL(pdfFile);
      });

      addPdf(classroomId, {
        file_name: pdfFile.name,
        file_url: fileUrl,
      });

      setPdfFile(null);
      // Clear file input visually
      const fileInput = document.getElementById("pdf-file-input");
      if (fileInput) fileInput.value = "";

      setSuccessMsg("PDF uploaded successfully!");

      // Refresh PDF list
      setPdfs(getPdfs(classroomId));
    } catch (err) {
      console.error(err);
      setErrorMsg(err.message || "Failed to upload PDF.");
    } finally {
      setUploadingPdf(false);
    }
  };

  if (loadingClassroom) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 flex-grow w-full flex flex-col items-center justify-center gap-4">
        <svg className="animate-spin h-10 w-10 text-blue-600" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
        <span className="text-slate-600 font-semibold">Loading classroom details...</span>
      </div>
    );
  }

  if (!classroom) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 flex-grow w-full text-center">
        <span className="text-5xl">🔍</span>
        <h2 className="text-2xl font-bold text-slate-800 mt-4">Classroom not found</h2>
        <p className="text-slate-500 mt-2">The classroom may have been deleted or the ID is invalid.</p>
        <Link href="/teacher" className="inline-block mt-6 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl">
          Back to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow w-full">
      {/* Back button & Title */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <Link href="/teacher" className="text-sm font-semibold text-blue-600 hover:underline flex items-center gap-1.5 mb-2">
            ← Back to Dashboard
          </Link>
          <h1 className="text-3xl font-extrabold text-slate-900">{classroom.name}</h1>
        </div>

        {/* Join Code Highlight Box */}
        <div className="flex items-center gap-3 bg-blue-600 text-white px-5 py-3 rounded-2xl shadow-md shadow-blue-600/10">
          <div>
            <div className="text-[10px] uppercase font-bold text-blue-200 tracking-wider">Join Code for Students</div>
            <code className="text-xl font-black select-all tracking-wider">{classroom.join_code}</code>
          </div>
          <button
            onClick={() => handleCopyCode(classroom.join_code)}
            className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors duration-150 text-white text-xs font-semibold"
          >
            {copied ? "Copied! ✓" : "Copy"}
          </button>
        </div>
      </div>

      {/* Messages */}
      {errorMsg && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm font-medium">
          ⚠️ {errorMsg}
        </div>
      )}
      {successMsg && (
        <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl text-sm font-medium">
          ✓ {successMsg}
        </div>
      )}

      {/* Main Grid: Left for Students, Right for PDFs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Student Section (8 Columns wide) */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          
          {/* Add Student Form */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span>👤</span> Add New Student
            </h2>
            <form onSubmit={handleAddStudent} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Name</label>
                <input
                  type="text"
                  placeholder="Student Name"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  required
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 transition-all text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Age</label>
                <input
                  type="number"
                  placeholder="Age"
                  value={studentAge}
                  onChange={(e) => setStudentAge(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 transition-all text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">10th Marks (%)</label>
                <input
                  type="number"
                  step="0.01"
                  placeholder="10th Marks"
                  value={marks10th}
                  onChange={(e) => setMarks10th(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 transition-all text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">12th Marks (%)</label>
                <input
                  type="number"
                  step="0.01"
                  placeholder="12th Marks"
                  value={marks12th}
                  onChange={(e) => setMarks12th(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 transition-all text-sm"
                />
              </div>
              <div className="sm:col-span-2 md:col-span-4 flex justify-end mt-2">
                <button
                  type="submit"
                  disabled={submittingStudent}
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold rounded-xl shadow-md transition-colors text-sm flex items-center gap-2"
                >
                  {submittingStudent ? "Adding..." : "Add Student"}
                </button>
              </div>
            </form>
          </div>

          {/* Students Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Registered Students</h2>
              <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md font-semibold">
                {students.length} Total
              </span>
            </div>

            <div className="overflow-x-auto">
              {students.length === 0 ? (
                <div className="text-center py-12 text-slate-500">
                  <span className="text-2xl">👥</span>
                  <p className="mt-2 text-sm font-medium">No students registered in this classroom yet.</p>
                </div>
              ) : (
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-55 bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider border-b border-slate-200">
                      <th className="px-6 py-3">Student Name</th>
                      <th className="px-6 py-3">Age</th>
                      <th className="px-6 py-3 text-right">10th Marks (%)</th>
                      <th className="px-6 py-3 text-right">12th Marks (%)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700 text-sm">
                    {students.map((student) => (
                      <tr key={student.id} className="hover:bg-slate-50 transition-colors duration-150">
                        <td className="px-6 py-4 font-semibold text-slate-900">{student.name}</td>
                        <td className="px-6 py-4">{student.age || "N/A"}</td>
                        <td className="px-6 py-4 text-right font-mono">{student.marks_10th ? `${student.marks_10th}%` : "N/A"}</td>
                        <td className="px-6 py-4 text-right font-mono">{student.marks_12th ? `${student.marks_12th}%` : "N/A"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>

        </div>

        {/* Right Column: PDFs Section (4 Columns wide) */}
        <div className="lg:col-span-4 flex flex-col gap-8">
          
          {/* Upload PDF Form */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span>📤</span> Upload Materials
            </h2>
            <form onSubmit={handleUploadPdf} className="flex flex-col gap-4">
              <div className="border-2 border-dashed border-slate-200 rounded-xl p-4 flex flex-col items-center justify-center hover:border-blue-500/50 transition-colors duration-200">
                <span className="text-3xl mb-2">📄</span>
                <input
                  type="file"
                  id="pdf-file-input"
                  accept=".pdf"
                  required
                  onChange={(e) => setPdfFile(e.target.files[0])}
                  className="text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer w-full"
                />
                <span className="text-[10px] text-slate-400 mt-2">Only PDF files are supported</span>
              </div>
              <button
                type="submit"
                disabled={uploadingPdf || !pdfFile}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-100 disabled:text-slate-400 text-white font-bold rounded-xl shadow-md transition-colors text-sm flex items-center justify-center gap-2"
              >
                {uploadingPdf ? "Uploading..." : "Upload PDF"}
              </button>
            </form>
          </div>

          {/* PDF List */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-900">Class Documents</h2>
            </div>
            
            <div className="p-4">
              {pdfs.length === 0 ? (
                <div className="text-center py-8 text-slate-500">
                  <span className="text-2xl">📭</span>
                  <p className="mt-2 text-xs font-medium">No documents shared yet.</p>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {pdfs.map((pdf) => (
                    <div
                      key={pdf.id}
                      className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200/60 hover:border-blue-200 transition-colors"
                    >
                      <div className="flex items-center gap-2.5 min-w-0 pr-2">
                        <span className="text-2xl flex-shrink-0">📄</span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-800 truncate" title={pdf.file_name}>
                            {pdf.file_name}
                          </p>
                          <span className="text-[10px] text-slate-400">
                            {new Date(pdf.uploaded_at).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      <a
                        href={pdf.file_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-1.5 bg-white border border-slate-200 hover:border-blue-500 hover:text-blue-600 text-slate-700 font-semibold rounded-lg text-xs transition-colors shadow-sm flex-shrink-0"
                      >
                        View
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
