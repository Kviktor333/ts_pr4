import { Classroom, TimeSlot, DayOfWeek } from "../types";
import { classrooms, schedule } from "../data/store";

export function addClassroom(classroom: Classroom): void {
    classrooms.push(classroom);
}

export function findAvailableClassrooms(timeSlot: TimeSlot, dayOfWeek: DayOfWeek): string[] {
    const occupiedNumbers = schedule
        .filter(l => l.dayOfWeek === dayOfWeek && l.timeSlot === timeSlot)
        .map(l => l.classroomNumber);

    return classrooms
        .filter(c => !occupiedNumbers.includes(c.number))
        .map(c => c.number);
}

export function getClassroomUtilization(classroomNumber: string): number {
    const lessonsCount = schedule.filter(l => l.classroomNumber === classroomNumber).length;
    const totalSlots = 5 * 5; 
    if (totalSlots === 0) return 0;
    return (lessonsCount / totalSlots) * 100;
}

export function reassignClassroom(lessonId: number, newClassroomNumber: string): boolean {
    const lesson = schedule.find(l => l.id === lessonId);
    if (!lesson) return false;

    const isOccupied = schedule.some(l => 
        l.id !== lessonId &&
        l.dayOfWeek === lesson.dayOfWeek && 
        l.timeSlot === lesson.timeSlot && 
        l.classroomNumber === newClassroomNumber
    );

    if (isOccupied) {
        console.log(`Classroom ${newClassroomNumber} is occupied.`);
        return false;
    }

    lesson.classroomNumber = newClassroomNumber;
    return true;
}