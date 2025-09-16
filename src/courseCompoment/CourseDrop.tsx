// นำรายวิชาที่ถอน แยกไปแสดงผลอีกส่วนหนึ่งของหน้าจอ 	(Component: CourseDrop )
import { useCourseStore } from "../store/courseStore";

export function CourseDrop() {
    const courses = useCourseStore((state) => state.courses);
    return (
        <>
            <ul>
                <h2>List</h2>
                {courses.length === 0 ? (
                    <li></li>
                ) : (
                    courses.map((course) => (
                        <li key={course.courseId}>
                            {course.courseId} - {course.courseNameTh} ({course.courseNameEn}), Credit: {course.credit}, Instructor: {course.instructor}, Grade: {course.grade}
                        </li>
                    ))
                )}
            </ul>
        </>
    );
}