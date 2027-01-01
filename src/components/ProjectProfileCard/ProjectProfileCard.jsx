import { Link } from 'react-router'
import './ProjectProfileCard.css'

export default function ProjectProfileCard ({metadata = {}}) {
    
    const listTechnologies = metadata.technologies.map(tech=>(<div className='project-technology' key={tech}>{tech}</div>))
    //Show only the featured ones
    const selectedTechnologies = listTechnologies.slice(0, 3)

    return (
        <Link to={`/projects/${metadata.id}`} className='project-card-link'>
            <div className="project-card">     
                <div className='project-image-container'>
                    <img className="project-image" src={metadata.imgurl}></img>
                </div>
                <div className='project-content'>
                    <h3 className='project-card-title'>
                        {metadata.title}
                    </h3>
                    <p className='project-card-summary'>
                        {metadata.summary}
                    </p>
                    <div className="project-technologies">
                        {selectedTechnologies}
                    </div>
                </div>
            </div>
        </Link>
    )
}