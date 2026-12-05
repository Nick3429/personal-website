import type { Project } from '../types';
import boxControlGif from '../assets/images/S0001_box_control.gif';

const projectsData: Project[] = [
    {
        title: 'NHL Best Forward Lines',
        description: 'A holistic evaluation of NHL Forward Lines to find out which lines performed the best offensively, defensively, and from an overall point of view during the 2023-2024 regular season using expected goals (xG)',
        technologies: ['Python', 'HTML'],
        link: 'https://medium.com/@nsofianakos/best-nhl-forward-lines-49e621b79486'
    },
    {
        title: 'NHL xG Model',
        description: 'Successfully built two expected goals (xG) models, Logistic Regression and XGBoost, based on NHL shot data for the 2023-2024 regular season, and ranked the top 15 players in terms of xG for the season',
        technologies: ['Python'],
        link: 'https://medium.com/@nsofianakos/nhl-expected-goals-xg-model-39bd2edba932'
    },
    {
        title: 'HALO Hackathon',
        description: "I'm building a full-stack website powered by a FastAPI backend on top of the HALO Hackathon data. It's a hands-on way to show how I use FastAPI and DuckDB together to turn raw data into an interactive product.",
        technologies: ['Python', 'FastAPI', 'DuckDB'],
        inProgress: true
    },
    {
        title: '2027 Big Data Cup',
        description: 'Goalie coaches teach positioning along three axes (angle, depth and squareness) and explain its payoff through box control. Neither is routinely measured. This project turns the three axes into three computable, pre-shot metrics using the 2027 Big Data Cup goalie pose and puck tracking data.',
        technologies: ['Python'],
        inProgress: true,
        download: {
            url: boxControlGif,
            fileName: 'Big-Data-Cup-2027-Box-Control-Preview.gif',
            label: 'Download Preview'
        }
    }
];

const Projects =()=> {
    return (
        <section id = "projects">
            <h2 className="section-title">Projects</h2>
            <div className = "projects-grid">
                {projectsData.map((project, index) => (
                    <div    
                        key={index}
                        className={`project-card${project.inProgress ? ' project-card--in-progress' : ''}`}
                    >
                        {project.inProgress && (
                            <span className="project-badge">
                                <span className="project-badge-dot" aria-hidden="true"></span>
                                Coming Soon
                            </span>
                        )}
                        <div className="project-header">
                            <h3>{project.title}</h3>
                        </div>
                        <div className="project-body">
                            <p>{project.description}</p>
                            <div className="project-tech">
                                {project.technologies.map((tech, techIndex) =>(
                                    <span key={techIndex} className="tech-tag">{tech}</span>
                            ))}
                        </div>
                        {(project.link || project.download) && (
                            <div className="project-actions">
                                {project.link && (
                                    <a href={project.link} className="project-visit-btn" target="_blank" rel="noopener noreferrer">
                                        Visit
                                    </a>
                                )}
                                {project.download && (
                                    <a
                                        href={project.download.url}
                                        download={project.download.fileName}
                                        className="project-visit-btn project-download-btn"
                                    >
                                        <svg className="project-btn-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                            <path d="M12 4v11" />
                                            <path d="M7 10l5 5 5-5" />
                                            <path d="M5 20h14" />
                                        </svg>
                                        {project.download.label}
                                    </a>
                                )}
                            </div>
                        )}
                    </div>
                </div>
                ))}
            </div>
        </section>
    );
};

export default Projects;