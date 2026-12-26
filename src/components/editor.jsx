import '../styles/editor.css'

function GeneralInfo() {
    return (
        <form className="general">
            <div>
                <label htmlFor="name">Full name: </label><br></br>
                <input type="text" id="name" name="name"></input>
            </div>
            <div>
                <label htmlFor="email">Email: </label><br></br>
                <input type="email" id="email" name="email"></input>
            </div>
            <div>
                <label htmlFor="phone">Phone number: </label><br></br>
                <input type="tel" id="phone" name="phone"></input>
            </div>
        </form>
    )
}

function Education() {
    return (
        <div>
            <form className="education">
                <div>
                    <label htmlFor="school">School: </label><br></br>
                    <input type="text" id="school" name="school"></input>
                </div>
                <div>
                    <label htmlFor="major">Major: </label><br></br>
                    <input type="text" id="major" name="major"></input>
                </div>
                <div>
                    <label htmlFor="educational-start-date">Start date: </label><br></br>
                    <input type="date" id="educational-start-date" name="educational-start-date"></input>
                </div>
                <div>
                    <label htmlFor="educational-end-date">End date: </label><br></br>
                    <input type="date" id="educational-end-date" name="educational-end-date"></input>
                </div>
            </form>
            <button>Add education</button>
        </div>
    );
}

function Experience() {
    return (
        <div>
            <form className="experience">
                <div>
                    <label htmlFor="company">Company: </label><br></br>
                    <input type="text" id="company" name="company"></input>
                </div>
                <div>
                    <label htmlFor="position">Position: </label><br></br>
                    <input type="text" id="position" name="position"></input>
                </div>
                <div>
                    <label htmlFor="experience-start-date">Start date: </label><br></br>
                    <input type="date" id="experience-start-date" name="experience-start-date"></input>
                </div>
                <div>
                    <label htmlFor="experience-end-date">End date: </label><br></br>
                    <input type="date" id="experience-end-date" name="experience-end-date"></input>
                </div>
                <div>
                    <label htmlFor="description">Description:</label><br></br>
                    <textarea placeholder="Description here" name="description"></textarea>
                </div>
            </form>
            <button>Add experience</button>
        </div>
    );
}

function InfoSection() {
    return (
        <div className="info">
            <GeneralInfo />
            <Education />
            <Experience />
        </div>
    );
}

export default InfoSection