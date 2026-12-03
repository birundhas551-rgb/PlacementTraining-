
import CourseCard from './CourseCard'

function Student(props) {
    return (
        <div className="student-box">
            <h2>Name: {props.name}</h2>
            <p>Age: {props.age}</p>
            <p>Gender: {props.gender}</p>

            <CourseCard
                name="Java"
                description="Easy to Learn"
            />
        </div>
    )
}

export default Student;
