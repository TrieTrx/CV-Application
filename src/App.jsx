import './App.css';
import InfoSection from './components/editor';
import PreviewSection from './components/preview';
import { useState } from 'react';
// import moment from 'moment';

const sample_info = {
  name: "Robin van Persie",
  email: "robvp123@gmail.com",
  phone: "123-456-7890"
};

const sample_education = {
  school: "Harvard University",
  location: "Cambridge, MA",
  study: "Computer Science",
  "educational-start-date": "8/24/2025",
  "educational-end-date": "4/30/2026",
  moreInfo: ""
};

const sample_experience = [
  {
    company: "McDonald",
    position: "Full Stack Engineer",
    startDate: "1/6/2026",
    endDate: "4/30/2026",
    description: ""
  }
];

function App() {
  let [info, setInfo] = useState({
    name: "",
    email: "",
    phone: "",
  });
  let [education, setEducation] = useState({
    school: "",
    study: "",
    "educational-start-date": "",
    "educational-end-date": "",
    moreInfo: ""
  });
  let [experiences, setExperiences] = useState([]);

  function handleInfo(e) {
    const {name, value} = e.target;
    setInfo(info => 
      ({
        ...info,
        [name]: value
      })
    );
  }
  function handleEducation(e) {
    const {name, value} = e.target;
    if(name.endsWith("date")) {
        const [year, month, day] = value.split('-');
        setEducation(education => 
        ({
          ...education,
          [name]: ((month && day && year) ? month + "/" + day + "/" + year : "")
        })
      );
    }
    else {
      setEducation(education => 
        ({
          ...education,
          [name]: value
        })
      );
    }
  }
  function addExperience(e) {
    const id = crypto.randomUUID();
    setExperiences((experiences) => {
      return  [
        ...experiences,
        {
        id: id,
        company: "",
        position: "",
        "experience-start-date": "",
        "experience-end-date": "",
        description: ""
        }
      ]
    });
  }
  function handleExperience(e, id) {
    const {name, value} = e.target 
    console.log(name, value);
    const newExperiences = experiences.map(experience => {
      if(experience.id === id) {
        if(name.endsWith("date")) {
          const [year, month, day] = value.split('-');
          return {
            ...experience,
            [name]: ((month && day && year) ? month + "/" + day + "/" + year : "")
          }
        }
        return {
          ...experience,
          [name]: value
        }
      }
      return experience
    })
    setExperiences(newExperiences);
  }
  
  return (
    <div id="container">
      <InfoSection handleInfo={handleInfo} handleEducation={handleEducation} handleExperiences={{experiences, addExperience, handleExperience}}/>
      <PreviewSection info={info} education={education} experiences={experiences}/>
    </div>
  );
}

export default App
