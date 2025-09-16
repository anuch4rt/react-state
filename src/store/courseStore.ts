// ข้อมูลรายวิชาที่ลงทะเบียนในภาคเรียนปัจจุบัน 
// ได้แก่ รหัสวิชา, ชื่อวิชา(ไทย), ชื่อวิชา(อังกฤษ), หน่วยกิต, ชื่ออาจารย์ผู้สอน, เกรด (CourseStore) 
import { create } from "zustand";

export interface Course {
    courseId: string;
    courseNameTh: string;
    courseNameEn: string;
    credit: number;
    instructor: string;
    grade: string;
}

interface CourseState {
    courses: Course[];
    droppedCourses: Course[];
    addCourse: (course: Course) => void;
    removeCourse: (courseId: string) => void;
}

export const useCourseStore = create<CourseState>((set) => ({
    courses: [],
    droppedCourses: [],
    addCourse: (course) =>
        set((state) => ({
            courses: [...state.courses, course],
        })),
    removeCourse: (courseId) =>
        set((state) => {
            const courseToDrop = state.courses.find((c) => c.courseId === courseId);
            if (!courseToDrop) return state;
            return {
                courses: state.courses.filter((c) => c.courseId !== courseId),
                droppedCourses: [...state.droppedCourses, courseToDrop],
            };
        }),
}));