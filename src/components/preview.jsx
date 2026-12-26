import '../styles/preview.css'

function GeneralInfo() {
    return (
        <div className="general-prev">
            <h1>[Full Name]</h1>
            <p> [Email] | [Phone number] </p>
        </div>
    )
}

function Education() {
    return (
        <div className="educational-prev">
            <p>[School name]</p>
            <p>[Location]</p>
            <p><b>[Degree pursued/pursuing]</b></p>
            <p>[Start date - End date]</p>
            <p>[Additional info]</p>
        </div>
    );
}

function Experience() {
    return (
        <div className="experience-prev">
            <div className="company">
                <p>[Company name]</p>
                <p>[Start date - End date]</p>
            </div>
            <p><b>[Position]</b></p>
            <ul>
                <li>Description 1</li>
                <li>Description 2</li>
            </ul>
        </div>
    );
}


function PreviewSection() {
    return (
        <div className="preview">
            <GeneralInfo />
            <Education />
            <Experience />
        </div>
    )
}

export default PreviewSection;