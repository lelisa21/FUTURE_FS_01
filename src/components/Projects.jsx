import {projects} from "./project";
const Projects = () => {
  return (
<section className="projects-section  p-3 m-5 ">
                <div className="section-header">
                    <h2><i className="fas fa-project-diagram"></i> Featured Projects</h2>
                    <div className="accent-line"></div>
                </div>               
                <div className="project-grid">      
                    {projects.map(project => (
                        <div className="border" key={project.id}>
                            <h3>{project.title}</h3>
                            <div className="">
                                <a href= {project.demo} target="_blank" rel="noopener noreferrer"><i className="fas fa-external-link-alt"></i>Live Demo</a>
                               <a href={project.github} target="_blank" className="project-link">
                                    <i className="fab fa-github"></i> Code
                                </a>
                            <p className="project-desc">{project.description}</p>
                               <div className="project-features">
                                {project.features.map(feature => (
                                     <span className="feature" key={feature.id}>
                                     <i className="fas fa-bolt"></i>{ feature}
                                      </span>
                                ))}
                            </div>
                            <div className="">
                                {project.stack.map(st => (
                                <span className="tech" key={st.id}>
                                  <i className="devicon-nextjs-original"></i> {st}
                                </span>
                                ))}
                            </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
   
  )
}
export default Projects;
