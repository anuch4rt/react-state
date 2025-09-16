// แสดงรายวิชาที่เพิ่มทั้งหมด (Component: CourseList)
import { useCourseStore } from "../store/courseStore";
import DropButton from "./DropButton";
import { CourseDrop } from "./CourseDrop";

export function CourseList() {
    const courses = useCourseStore((state) => state.courses);
    return (
        <>
            <h1>Drop list</h1>
            {courses.length === 0 ? (
                <p></p>
            ) : (
                <ul>
                    {courses.map((course) => (
                        <li key={course.courseId}>
                            {course.courseId} - {course.courseNameTh} ({course.courseNameEn}), Credit: {course.credit}, Instructor: {course.instructor}, Grade: {course.grade}
                            <DropButton courseId={course.courseId} />
                        </li>
                    ))}
                </ul>
            )}
            <CourseDrop />
        </>
    )
}