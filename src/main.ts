// src/main.ts
import { addProfessor } from "./services/professors";
import { addClassroom, findAvailableClassrooms, getClassroomUtilization, reassignClassroom } from "./services/classrooms";
import { addCourse } from "./services/courses";
import { addLesson } from "./services/lessons";

// --- Initializing Data ---
console.log("--- Initializing Data ---");
addProfessor({ id: 1, name: "Ivanov", department: "Math" });
addProfessor({ id: 2, name: "Petrov", department: "CS" });

addClassroom({ number: "101", capacity: 30, hasProjector: true });
addClassroom({ number: "102", capacity: 50, hasProjector: false });

addCourse({ id: 1, name: "Math Analysis", type: "Lecture" });
addCourse({ id: 2, name: "Programming", type: "Lab" });

// --- Adding Lessons ---
console.log("\n--- Adding Lessons ---");

addLesson({ 
    id: 1, courseId: 1, professorId: 1, classroomNumber: "101", 
    dayOfWeek: "Monday", timeSlot: "8:30-10:00" 
});

// Конфлікт
addLesson({ 
    id: 2, courseId: 2, professorId: 2, classroomNumber: "101", 
    dayOfWeek: "Monday", timeSlot: "8:30-10:00" 
});

// --- Analytics ---
console.log("\n--- Analytics ---");
const freeRooms = findAvailableClassrooms("8:30-10:00", "Monday");
console.log("Free rooms:", freeRooms);

const utilization = getClassroomUtilization("101");
console.log(`Utilization 101: ${utilization}%`);

// --- Modification ---
console.log("\n--- Modification ---");
reassignClassroom(1, "102");
console.log("Reassigned lesson 1 to 102");