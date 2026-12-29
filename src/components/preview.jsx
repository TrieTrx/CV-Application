import '../styles/preview.css'

function GeneralInfo({ info }) {
    return (
        <div className="general-prev">
            <h1> {(info.name === '' ? "[Full Name]" : info.name)}</h1>
            <p> {(info.email === '' ? "[Email]" : info.email)} | {(info.phone === '' ? "[Phone number]" : info.phone)} </p>
        </div>
    )
}

function Education({ education }) {
    return (
        <div className="educational-prev">
            <p>{education.school === '' ? "[School name]" : education.school}</p>
            <p>{education.location === '' ? "[Location]" : education.location}</p>
            <p><b>{education.study === '' ? "[Degree pursued/pursuing]" : education.study}</b></p>
            <p>{education["educational-start-date"] !== '' && education["educational-start-date"]} {education["educational-end-date"] !== '' && ` - ${education["educational-end-date"]}`}</p>
            {education.moreInfo !== '' && <p>{education.moreInfo}</p>}
        </div>
    );
}

function Experience({ experiences }) {
    return (
        <div>
            {experiences.map(experience =>
                <div className="experience-prev" key={experience.id}>
                    <div className="company">
                        <p>{experience.company === "" ? "[Company name]" : experience.company}</p>
                        <p>{experience["experience-start-date"] !== '' && experience["experience-start-date"]} {experience["experience-end-date"] !== '' && ` - ${experience["experience-end-date"]}`}</p>
                    </div>
                    <p><b>{experience.position === "" ? "[Position]" : experience.position}</b></p>
                    <ul>{experience.description !== "" && experience.description.split("\n").map((skill) =><li>{skill}</li>)}</ul>
                </div>
            )}
        </div>
    );
}


function PreviewSection({ info, education, experiences }) {
    return (
        <div className="preview">
            <GeneralInfo info={info}/>
            <Education education={education}/>
            <Experience experiences={experiences}/>
        </div>
    )
}

export default PreviewSection;