import { Course, CourseType } from "../types";
import { courses, schedule } from "../data/store";

export function addCourse(course: Course): void {
    courses.push(course);
}

export function getMostPopularCourseType(): CourseType {
    const counts: { [key in CourseType]: number } = { Lecture: 0, Seminar: 0, Lab: 0, Practice: 0 };

    schedule.forEach(lesson => {
        const course = courses.find(c => c.id === lesson.courseId);
        if (course) {
            counts[course.type]++;
        }
    });

    let max = 0;
    let popular: CourseType = "Lecture";

    (Object.keys(counts) as CourseType[]).forEach(type => {
        if (counts[type] > max) {
            max = counts[type];
            popular = type;
        }
    });

    return popular;
}