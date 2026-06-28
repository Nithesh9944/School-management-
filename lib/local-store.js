const STORAGE_KEY = "educlass-store";

const createInitialStore = () => ({
  classrooms: [],
  studentsByClassroom: {},
  pdfsByClassroom: {},
});

const hasWindow = () => typeof window !== "undefined";

const safeParse = (value) => {
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
};

export const generateId = () => {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

export const generateJoinCode = (existingCodes = new Set()) => {
  for (let attempt = 0; attempt < 50; attempt += 1) {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    if (!existingCodes.has(code)) {
      return code;
    }
  }

  throw new Error("Failed to generate a unique join code");
};

export const getStore = () => {
  if (!hasWindow()) {
    return createInitialStore();
  }

  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    return createInitialStore();
  }

  const parsed = safeParse(stored);
  if (!parsed || typeof parsed !== "object") {
    return createInitialStore();
  }

  return {
    classrooms: Array.isArray(parsed.classrooms) ? parsed.classrooms : [],
    studentsByClassroom: parsed.studentsByClassroom && typeof parsed.studentsByClassroom === "object" ? parsed.studentsByClassroom : {},
    pdfsByClassroom: parsed.pdfsByClassroom && typeof parsed.pdfsByClassroom === "object" ? parsed.pdfsByClassroom : {},
  };
};

export const setStore = (store) => {
  if (!hasWindow()) {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
};

export const getClassrooms = () => getStore().classrooms;

export const getClassroomById = (id) => getStore().classrooms.find((classroom) => classroom.id === id) || null;

export const getClassroomByJoinCode = (joinCode) => getStore().classrooms.find((classroom) => classroom.join_code === joinCode) || null;

export const createClassroom = (name) => {
  const store = getStore();
  const existingCodes = new Set(store.classrooms.map((classroom) => classroom.join_code));
  const classroom = {
    id: generateId(),
    name: name.trim(),
    join_code: generateJoinCode(existingCodes),
    created_at: new Date().toISOString(),
  };

  const nextStore = {
    ...store,
    classrooms: [classroom, ...store.classrooms],
  };

  setStore(nextStore);
  return classroom;
};

export const getStudents = (classroomId) => getStore().studentsByClassroom?.[classroomId] || [];

export const addStudent = (classroomId, student) => {
  const store = getStore();
  const students = store.studentsByClassroom?.[classroomId] || [];
  const nextStudent = {
    id: generateId(),
    classroom_id: classroomId,
    name: student.name.trim(),
    age: student.age ? Number(student.age) : null,
    marks_10th: student.marks_10th ? Number(student.marks_10th) : null,
    marks_12th: student.marks_12th ? Number(student.marks_12th) : null,
  };

  const nextStore = {
    ...store,
    studentsByClassroom: {
      ...store.studentsByClassroom,
      [classroomId]: [...students, nextStudent].sort((left, right) => left.name.localeCompare(right.name)),
    },
  };

  setStore(nextStore);
  return nextStudent;
};

export const getPdfs = (classroomId) => getStore().pdfsByClassroom?.[classroomId] || [];

export const addPdf = (classroomId, pdf) => {
  const store = getStore();
  const nextPdf = {
    id: generateId(),
    classroom_id: classroomId,
    file_name: pdf.file_name,
    file_url: pdf.file_url,
    uploaded_at: new Date().toISOString(),
  };

  const nextStore = {
    ...store,
    pdfsByClassroom: {
      ...store.pdfsByClassroom,
      [classroomId]: [nextPdf, ...(store.pdfsByClassroom?.[classroomId] || [])],
    },
  };

  setStore(nextStore);
  return nextPdf;
};

export const resetStore = () => {
  if (!hasWindow()) {
    return;
  }

  window.localStorage.removeItem(STORAGE_KEY);
};
