// แบบฟอร์มการเพิ่มรายวิชา (Component: CourseForm) 
import { useCourseStore } from "../store/courseStore";
import { useState } from "react";

export function CourseForm() {
    const addCourse = useCourseStore((state) => state.addCourse);
    const [courseId, setCourseId] = useState("");
    const [courseNameTh, setCourseNameTh] = useState("");
    const [courseNameEn, setCourseNameEn] = useState("");
    const [credit, setCredit] = useState(0);
    const [instructor, setInstructor] = useState("");
    const [grade, setGrade] = useState("");
    const handleSubmit = (e: any) => {
        e.preventDefault();
        if (courseId.trim() === "" || courseNameTh.trim() === "" || courseNameEn.trim() === "" || credit <= 0 || instructor.trim() === "" || grade.trim() === "") {
            alert("Please fill in all fields");
            return;
        }
        addCourse({ courseId, courseNameTh, courseNameEn, credit, instructor, grade });
        setCourseId("");
        setCourseNameTh("");
        setCourseNameEn("");
        setCredit(0);
        setInstructor("");
        setGrade("");
    } 
    return (
        <>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Course ID" value={courseId} onChange={(e) => setCourseId(e.target.value)} />
                <input type="text" placeholder="Course Name (TH)" value={courseNameTh} onChange={(e) => setCourseNameTh(e.target.value)} />
                <input type="text" placeholder="Course Name (EN)" value={courseNameEn} onChange={(e) => setCourseNameEn(e.target.value)} />
                <input type="number" placeholder="Credit" value={credit} onChange={(e) => setCredit(Number(e.target.value))} />
                <input type="text" placeholder="Instructor" value={instructor} onChange={(e) => setInstructor(e.target.value)} />
                <input type="text" placeholder="Grade" value={grade} onChange={(e) => setGrade(e.target.value)} />
                <button type="submit">Add Course</button>
            </form>
        </>
    )
}