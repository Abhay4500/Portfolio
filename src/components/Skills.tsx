
import './Skills.css';

const Skills = () => {
  const skills = [
    { name: 'React.js', level: '90%' },
    { name: 'Next.js', level: '85%' },
    { name: 'TypeScript', level: '85%' },
    { name: 'JavaScript (ES6+)', level: '95%' },
    { name: 'Node.js', level: '80%' },
    { name: 'Express.js', level: '85%' },
    { name: 'MongoDB', level: '80%' },
    { name: 'HTML5/CSS3', level: '95%' },
    { name: 'Docker', level: '75%' },
    { name: 'Amazon S3', level: '80%' }
  ];

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <h2 className="section-title">My Skills</h2>
        
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div key={index} className="skill-card glass animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="skill-info">
                <h4>{skill.name}</h4>
                <span>{skill.level}</span>
              </div>
              <div className="skill-bar-bg">
                <div 
                  className="skill-bar-fill"
                  style={{ width: skill.level }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
