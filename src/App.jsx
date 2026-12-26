import './App.css'
import InfoSection from './components/editor'
import PreviewSection from './components/preview'

const sample_info = {
  name: "Robin van Persie",
  email: "robvp123@gmail.com",
  phone: "123-456-7890"
};

const sample_education = [
  {
  school: "Harvard University",
  study: "Computer Science",
  startDate: "8/24/2025"
  }
];

const sample_experience = [
  {
    companyName: "McDonald",
    position: "Full Stack Engineer",
    startDate: "1/6/2026",
    endDate: "4/30/2026"
  }
];

function App() {
  return (
    <div id="container">
      <InfoSection />
      <PreviewSection />
    </div>
  );
}

export default App
