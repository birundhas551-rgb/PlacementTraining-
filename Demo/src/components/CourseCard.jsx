
function CourseCard(props) {
    return (
        <div className="course-card">
            <h2>{props.name}</h2>
            <p>{props.description}</p>
        </div>
    )
}

export default CourseCard;
