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


function PreviewSection({ info, education }) {
    return (
        <div className="preview">
            <GeneralInfo info={info}/>
            <Education education={education}/>
            <Experience />
        </div>
    )
}

export default PreviewSection;