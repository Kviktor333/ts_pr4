// src/data/store.ts
import { Professor, Classroom, Course, Lesson } from "../types"; // Імпортуємо типи

export const professors: Professor[] = [];
export const classrooms: Classroom[] = [];
export const courses: Course[] = [];
export let schedule: Lesson[] = [];

// Функція для оновлення розкладу (для видалення уроків)
export function updateSchedule(newSchedule: Lesson[]): void {
    schedule.splice(0, schedule.length, ...newSchedule);
}