import { useState } from 'react'
import './Career.css'
import NavBar from '../NavBar/NavBar'
import Footer from '../Footer/Footer'
import Trajectory from '../Trajectory/Trajectory'

export default function Career (){
    
    const [activeTab, setTab] = useState("work")
    function handleWorkClick() {
        setTab("work")
    }
    function handleEducationClick() {
        setTab("education")
    }

    const workMilestones = [{
        logo: "/src/assets/HP-scds.png",
        institution: "HP SCDS",
        position: "intern",
        duration: "2025-2026",
        tasks: ["Digitalization of celestial globes from University of Salamanca.",
              "Acquired knowledge about photography, lightning and digitalization software."]
    },
    {
        logo: "/src/assets/GRIAL-logo.png",
        institution: "GRIAL",
        position: "intern",
        duration: "2024",
        tasks: ["Developed Django multiuser app in the MVT paradigm.",
             "Learned AI and prompt engineering."]
    }]

    const educationMilestones = [{
        logo: "/src/assets/logo-usal.png",
        institution: "University of Salamanca",
        position: "MSc in Computer Science",
        duration: "2024-2026",
        tasks: ["Graduated with the highest GPA in my cohort."]
    },
    {
        logo: "/src/assets/logo-usal.png",
        institution: "University of Salamanca",
        position: "BSc in Computer Science",
        duration: "2020-2024"
    }]

    return(
        <div className="career">
            <div className="career-tabs">
                <button onClick={handleWorkClick} className="career-btn" name="work-tab"
                    style={{ color: activeTab === "work" ? "var(--secondary)" : "var(--text)",
                             fontWeight: activeTab === "work" ? "bold" : "normal",
                             borderBottom: activeTab === "work" ? "2px solid var(--secondary)" : "1px solid var(--text)"}}
                    >
                    Work
                </button>
                <button onClick={handleEducationClick} className="career-btn" name="education-tab" 
                    style={{ color: activeTab === "education" ? "var(--secondary)" : "var(--text)",
                             fontWeight: activeTab === "education" ? "bold" : "normal",
                             borderBottom: activeTab === "education" ? "2px solid var(--secondary)" : "1px solid var(--text)"
                            }}
                    >
                    Education
                </button>
            </div>
            <div className='trajectory'>
                {activeTab === "work" ? <Trajectory milestones={workMilestones}/> : <Trajectory milestones={educationMilestones}/>}
            </div>
        </div>
    )
}