import "./About.css";

const About = () => {
  return (
    <section id="about" className="about fade-up">
      <h2 className="section-title">About Me</h2>

      <div className="about-container">
        <div className="about-text">
          <h3>I'm Ramu B</h3>
          <p>
            Currently pursuing a Bachelor's degree in Computer Science and
            Engineering at Maharaja Institute Of Technology in Mysore.
            My proficiency lies in problem solving and Web Development.
            I build WebApps and Websites using MERN Stack.
            Working for myself to improve my skills.
          </p>

          <div className="about-info">
            <p><strong>Age:</strong> 21</p>
            <p><strong>Phone:</strong> +91 9886845332</p>
            <p><strong>Email:</strong> ramub9634@gmail.com</p>
            <p><strong>Place:</strong> Karnataka, India</p>
          </div>

          <a href="/Ramu_B_Resume.pdf" download className="resume-btn">
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
