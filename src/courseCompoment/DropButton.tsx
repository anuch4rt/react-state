// สามารถเลือกรายวิชาที่ต้องการถอนได้ 	(ปุ่ม Component: DropButton) 
import { useCourseStore } from "../store/courseStore";

interface DropButtonProps {
    courseId: string;
}
export default function DropButton({ courseId }: DropButtonProps) {
    const removeCourse = useCourseStore((state) => state.removeCourse);
    return (
        <>
            <button onClick={() => removeCourse(courseId)}>Drop</button>
        </>
    )
}