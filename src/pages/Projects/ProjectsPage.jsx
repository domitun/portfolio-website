import ProjectProfileCard from "../../components/ProjectProfileCard/ProjectProfileCard";

export default function ProjectsPage() {
  
  //eager imports modules directly and obtain only the metadata for each project.
  const modulesMetadata = import.meta.glob('../../content/*.mdx', { import: 'metadata', eager: true })
  //transform metadata into an array
  const metadata = Object.values(modulesMetadata)

  const listMetadata = metadata.map(mod =>
    <ProjectProfileCard key={mod.title}
      metadata={mod}
    >
    </ProjectProfileCard>)
  return (
    <>
      <h1>Projects</h1>
      <div className="projects-page-projects-list">
        {listMetadata}
      </div>
    </>
  )
}