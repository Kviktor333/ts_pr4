import { Lesson, ScheduleConflict } from "../types";
import { schedule, updateSchedule } from "../data/store";

export function validateLesson(lesson: Lesson): ScheduleConflict | null {
    for (const existingLesson of schedule) {
        if (existingLesson.dayOfWeek === lesson.dayOfWeek && existingLesson.timeSlot === lesson.timeSlot) {
            if (existingLesson.classroomNumber === lesson.classroomNumber) {
                return { type: "ClassroomConflict", lessonDetails: existingLesson };
            }
            if (existingLesson.professorId === lesson.professorId) {
                return { type: "ProfessorConflict", lessonDetails: existingLesson };
            }
        }
    }
    return null;
}

export function addLesson(lesson: Lesson): boolean {
    const conflict = validateLesson(lesson);
    if (conflict) {
        console.log(`FAILED to add lesson: ${conflict.type}`);
        return false;
    }
    schedule.push(lesson);
    console.log(`Lesson added successfully.`);
    return true;
}

export function getProfessorSchedule(professorId: number): Lesson[] {
    return schedule.filter(l => l.professorId === professorId);
}

export function cancelLesson(lessonId: number): void {
    const newSchedule = schedule.filter(l => l.id !== lessonId);
    updateSchedule(newSchedule);
    console.log(`Lesson ${lessonId} cancelled.`);
}