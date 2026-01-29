import "./Projects.css";

const Projects = () => {
  return (
    <section id="projects" className="projects fade-up">
      <h2 className="section-title">Projects</h2>

      <div className="projects-container">

        <div className="project-card">
          <img src="/localgem.jpeg" alt="Local Gem Finder" />
          <h3>Local Gem Finder</h3>
          <p className="tech">
            React.js, Node.js, Express.js, PostgreSQL, JWT
          </p>
          <ul>
            <li>Built RESTful APIs and backend services for user-driven content</li>
            <li>Designed relational schemas and optimized SQL queries</li>
            <li>Integrated backend with map-based frontend features</li>
          </ul>
        </div>

        <div className="project-card">
          <img src="/school.jpeg" alt="International School Management System" />
          <h3>International School Management System</h3>
          <p className="tech">
            MongoDB, Express.js, React.js, Node.js, JWT
          </p>
          <ul>
            <li>Role-based platform for Students, Teachers, Parents, Admin</li>
            <li>JWT auth with Email OTP using Nodemailer</li>
            <li>File uploads using Multer with admin approval workflow</li>
          </ul>
        </div>

        <div className="project-card">
          <img src="/genomic.jpeg" alt="Genomic Data Analysis" />
          <h3>Genomic Data Analysis</h3>
          <p className="tech">
            Random Forest, SVM, Neural Network
          </p>
          <ul>
            <li>ML system to predict disease risk using SNP features</li>
            <li>Compared RF, SVM, NN using standard evaluation metrics</li>
            <li>Designed interactive data analysis interface</li>
          </ul>
        </div>

      </div>
    </section>
  );
};

export default Projects;
