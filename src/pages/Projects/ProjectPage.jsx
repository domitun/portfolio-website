import { useParams } from "react-router"
import "./ProjectPage.css"
import { lazy, Suspense, useMemo } from "react"
import { allProjectsMetadata } from "../../utils/projects"
import { Layers, SquareArrowUpRightExit, RectangleHorizontalPlay } from 'lucide-react'

export default function Project() {
  const params = useParams()
  const projectId = params.projectId
  
  //Only import the default module (MDX content)
  const modules = import.meta.glob("../../content/*.mdx")

  // const projectSections = projectContent.sections.map(s=>
  //   (<div className="project-section">
  //     <h2>{s.heading}</h2>
  //     <p>{s.content}</p>
  //   </div>)
  // )

  //metadata imported from utils
  const pathFromUtils = `../content/${projectId}.mdx`
  const metadata = allProjectsMetadata[pathFromUtils]
  
  const ComponentMDX = useMemo(() => {
    // Find the file to be imported 
    const path = `../../content/${projectId}.mdx`
    const module = modules[path]

    //Return null when MDX file with specified ID not found:
    if (!module) return null

    //lazy extracts the default mdx content
    return lazy(module)
  })

  const listTags = metadata.technologies.map(tag => (
    <div key={tag} className="project-page-tag">
      {tag}
    </div>
  ));

  return(
    <><article className="project-page">
        <div className="project-page-metadata">
          <img className="project-page-cover" src={metadata.imgurl}></img>
          <h1 className="project-page-title">{metadata.title}</h1>
          <div className="project-page-resources">
            <a className='bio-social-icon github' href='https://github.com/domitun'>
                <svg version="1.1" xmlns="http://www.w3.org/2000/svg"  width="24" height="24" viewBox='0 0 1280 1280' fill='currentColor'>
                    <path d="M525,927c-7.29,10.85-14.82,21.48-20.44,33.32c-6.56,13.85-9.91,36.07-20.12,46.97c-7.05,7.55-28.81,10.16-38.99,11.78c-82.77,13.21-108.93-37.64-157.02-91.35c-19.32-21.58-60.55-46.57-89.85-31.7c-4.92,2.49-11.06,5.53-8.82,11.66c2.2,6.07,14.32,14.42,19.41,18.84c20.36,17.67,39.13,37.05,53.23,60.17c10.8,17.72,19.55,36.47,30.97,53.86c7.06,10.74,14.53,21.51,24.54,29.74c36.73,30.21,95.26,28.73,139.95,25.8c4.92-.32,22.4-2.98,26.14-1.09c1.71,.86,1.16,15.36,1.16,17.86c.03,21.75,.04,43.5,.07,65.25c.02,19.42,5.3,39.89-12.68,52.09c-14.65,9.95-27.96,4.13-43.22-.78c-87.29-28.1-163.33-84.36-227.59-148.55c-78.56-78.48-133.58-181.6-158.35-289.66C-18.53,521.11,108.89,241.6,354.3,112.2c46.55-24.55,96.77-44.17,148.19-55.67c46.73-10.46,93.16-13.02,140.89-12.79c55.67,.27,111.07,5.67,164.85,20.51c84.33,23.28,162.62,67.08,228.88,123.93c260.08,223.13,289.66,618,58.91,873.59c-40.26,44.58-84.51,82.83-136.17,113.82c-24.24,14.54-106.42,60.51-127.51,62.02c-9.4,.68-18.62-3.1-26.44-7.96c-2.21-1.37-8.87-5.39-9.9-7.65c-3.21-7.07-2.48-116.67-2.72-133.51c-.29-20.86,1.96-94.48-3.98-109.44c-6.95-17.55-21.05-34.23-29.88-51.23c-.67-1.3,.13-2.46,.58-3.82c29.16-5.35,58.6-10.15,86.93-19.05c97.6-30.64,156.01-95.45,177.27-195.24c9.82-46.11,12.19-92.69,2.35-139.04c-5.38-25.36-14.2-50.04-26.64-72.81c-6.8-12.44-23.09-30.66-25.67-43.46c-2.4-11.84,4.01-25.83,5.2-37.91c2.23-22.64,.66-106.54-17.57-120.24c-2.23-1.67-4.26-1.93-6.93-2.35c-45.56-7.06-95.76,21.65-133.06,44.79c-7.37,4.58-19.46,14.77-27.66,16.12c-6.87,1.13-17.36-3.15-24.17-4.89c-37-9.43-76.16-10.15-114.16-10.11c-45.98,.04-91.97-.48-137.25,8.81c-7.97,1.64-22.52,7.51-30.14,5.95c-8.79-1.8-20.63-10.86-28.56-15.45c-24.71-14.3-64.76-41.87-93.36-46.24c-9.07-1.39-18.14-.32-27.14,1.08c-5.98,.93-12.22,1.46-17.41,4.86c-22.34,14.61-22.44,91.73-19.5,115.8c1.29,10.57,8.92,32.53,6.68,41.46c-3.08,12.29-15.63,24.33-22.63,34.85c-6.71,10.08-12.33,20.85-16.81,32.1c-19.06,47.88-18.69,106.93-13.62,157.57c13.93,139.3,91.38,206.16,223.58,234.85c9.78,2.12,39.34,4.65,45.27,11.55Z"/>
                </svg>
            </a>
            <a className='bio-social-icon github' href='https://github.com/domitun'>
                <SquareArrowUpRightExit/>
            </a>
            <a className='bio-social-icon github' href={metadata.demo}>
                <RectangleHorizontalPlay/>
            </a>
            
          </div>
          <div className="project-page-tags">
            <Layers/>
            Technologies: 
            {listTags}
          </div>
        </div>
        <Suspense fallback={<p>Content is loading...</p>}>
          <ComponentMDX></ComponentMDX>
        </Suspense>
      </article>
      
    </>
  )
}