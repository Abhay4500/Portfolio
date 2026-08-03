
import { ExternalLink, Link } from 'lucide-react';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'AIOneStudio - AI Media Platform',
      description: 'Planned and shipped REST APIs for AI-driven media workflows, reducing processing turnaround time by 35%. Built async job handling mechanisms using Node.js for long-running processes and created performance monitoring dashboards.',
      tags: ['Node.js', 'REST APIs', 'Async Processing', 'Analytics'],
      demoUrl: 'https://aionestudio.com',
      // githubUrl: '#'
    },
    {
      title: 'Admin Panel for Internal Investors',
      description: 'A fullstack admin panel for investors to track their invested amount, current supply of tokens, total purchases, token sale growth, and validator data in real-time.',
      tags: ['React', 'Node.js', 'Fullstack', 'Web3'],
      // demoUrl: '#',
      // githubUrl: '#'
    },
    {
      title: 'Funnft - NFT Marketplace',
      description: 'Developed a feature-rich frontend for an NFT marketplace, integrating Wagmi and various Web3 libraries to provide a seamless minting and trading experience.',
      tags: ['React', 'Wagmi', 'Web3', 'Frontend'],
      demoUrl: 'https://www.funnft.com',
      // githubUrl: '#'
    },
    {
      title: 'Token Presale Platform',
      description: 'Developed the official presale platform for the TQF token on the Torus chain, enabling early investors to seamlessly participate in the token offering.',
      tags: ['Torus Chain', 'TQF Token', 'Web3', 'Smart Contracts'],
      demoUrl: 'https://presale.toruschain.com/',
      // githubUrl: '#'
    }
  ];

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <h2 className="section-title">Featured Work</h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card glass animate-fade-in" style={{ animationDelay: `${index * 0.2}s` }}>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
              <div className="project-links">
                {/* <a href={project?.githubUrl} className="project-link" aria-label="Github Repo">
                  <Link size={20} />
                </a> */}
                <a href={project.demoUrl} className="project-link" aria-label="Live Demo">
                  <ExternalLink size={20} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
