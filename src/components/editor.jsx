import '../styles/editor.css'

function GeneralInfo({ handleInfo }) {
    return (
        <form className="general">
            <div>
                <label htmlFor="name">Full name: </label><br></br>
                <input type="text" id="name" name="name" onChange={handleInfo}></input>
            </div>
            <div>
                <label htmlFor="email">Email: </label><br></br>
                <input type="email" id="email" name="email" onChange={handleInfo}></input>
            </div>
            <div>
                <label htmlFor="phone">Phone number: </label><br></br>
                <input type="tel" id="phone" name="phone" onChange={handleInfo}></input>
            </div>
        </form>
    )
}

function Education({ handleEducation }) {
    return (
        <div>
            <form className="education">
                <div>
                    <label htmlFor="school">School: </label><br></br>
                    <input type="text" id="school" name="school" onChange={handleEducation}></input>
                </div>
                <div>
                    <label htmlFor="location">Location: </label><br></br>
                    <input type="text" id="location" name="location" onChange={handleEducation}></input>
                </div>
                <div>
                    <label htmlFor="study">Major: </label><br></br>
                    <input type="text" id="study" name="study" onChange={handleEducation}></input>
                </div>
                <div>
                    <label htmlFor="educational-start-date">Start date: </label><br></br>
                    <input type="date" id="educational-start-date" name="educational-start-date" onChange={handleEducation}></input>
                </div>
                <div>
                    <label htmlFor="educational-end-date">End date: </label><br></br>
                    <input type="date" id="educational-end-date" name="educational-end-date" onChange={handleEducation}></input>
                </div>
                <div>
                    <label htmlFor="moreInfo">Additional info: </label><br></br>
                    <input type="text" id="moreInfo" name="moreInfo" onChange={handleEducation}></input>
                </div>
            </form>
        </div>
    );
}

function Experience({handleExperiences}) {
    const { experiences, addExperience, handleExperience } = handleExperiences;
    return (
        <div>
            {experiences.map(experience =>
                <form className="experience" key={experience.id}>
                    <div>
                        <label htmlFor="company">Company: </label><br></br>
                        <input type="text" id={`${experience.id}-company`} name="company" onChange={e => handleExperience(e, experience.id)}></input>
                    </div>
                    <div>
                        <label htmlFor="position">Position: </label><br></br>
                        <input type="text" id={`${experience.id}-position`} name="position" onChange={e => handleExperience(e, experience.id)}></input>
                    </div>
                    <div>
                        <label htmlFor="experience-start-date">Start date: </label><br></br>
                        <input type="date" id={`${experience.id}-experience-start-date`} name="experience-start-date" onChange={e => handleExperience(e, experience.id)}></input>
                    </div>
                    <div>
                        <label htmlFor="experience-end-date">End date: </label><br></br>
                        <input type="date" id={`${experience.id}-experience-end-date`} name="experience-end-date" onChange={e => handleExperience(e, experience.id)}></input>
                    </div>
                    <div>
                        <label htmlFor="description">Description:</label><br></br>
                        <textarea placeholder="Description here" id={`${experience.id}-description`} name="description" onChange={e => handleExperience(e, experience.id)}></textarea>
                    </div>
                </form>
            )}
            <button onClick={addExperience}>Add experience</button>
        </div>
    );
}

function InfoSection({ handleInfo, handleEducation, handleExperiences}) {
    return (
        <div className="info">
            <GeneralInfo handleInfo={handleInfo}/>
            <Education handleEducation={handleEducation}/>
            <Experience handleExperiences={handleExperiences}/>
        </div>
    );
}

export default InfoSection