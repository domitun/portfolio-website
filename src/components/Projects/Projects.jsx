import './Projects.css';
import ProjectProfileCard from "../ProjectProfileCard/ProjectProfileCard";

const summaryThesis = "My Master's Thesis. A web platform for exploring, analyzing and visualizing AMR samples." 
const summaryBSThesis = "My Bachelor's Thesis. A multiuser app for tracking progress and support computer science students."

const featuredProjectObject = {
    id: "master-thesis",
    imgurl: `/src/assets/samples-visualization-thumbnail.png`,
    title: "Visualization of environmental data",
    summary: `${summaryThesis}`,
    technologies: ["Angular", "D3.js", "Docker"]
}

const featuredProjectObject2 = {
    id: "bachelor-thesis",
    imgurl: `/src/assets/samples-visualization-thumbnail.png`,
    title: "Chatbot for learning support in computer science subjects",
    summary: `${summaryBSThesis}`,
    technologies: ["Python", "Django", "GitLab"]
}

export default function Projects () {
    return (
        <section className="projects">
            <h2>Selected projects</h2>
            <div className="project-cards">
                <ProjectProfileCard
                    metadata = {featuredProjectObject}
                >
                </ProjectProfileCard>

                <ProjectProfileCard
                    metadata={featuredProjectObject2}
                >
                </ProjectProfileCard>
            </div>
        </section>

    )
}