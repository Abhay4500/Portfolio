
import './About.css';

const About = () => {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <h2 className="section-title">About Me</h2>

        <div className="about-content glass animate-fade-in">
          <div className="about-text">
            <h3>Hi, I'm a passionate developer</h3>
            <p>
              I am a Fullstack Developer with a strong foundation in both frontend and backend technologies.
              My journey in web development started with a curiosity for creating interactive user interfaces,
              which quickly evolved into a passion for architecting scalable, end-to-end solutions.
            </p>
            <p>
              Whether it's crafting pixel-perfect React/Next.js frontends or building robust Node.js/Express
              backends connected to MongoDB, I enjoy the entire process of bringing ideas to life through code.
            </p>

            <div className="stats">
              {/* <div className="stat-item">
                <span className="stat-number">5+</span>
                <span className="stat-label">Projects Completed</span>
              </div> */}
              <div className="stat-item">
                <span className="stat-number">Modern</span>
                <span className="stat-label">Tech Stack</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">100%</span>
                <span className="stat-label">Commitment</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
