import {
  SiC,
  SiJavascript,
  SiPython,
  SiHtml5,
  SiCss3,
  SiBootstrap,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiGit,
  SiGithub,
  SiPostman
} from "react-icons/si";

import { FaJava } from "react-icons/fa";
import "./Skills.css";

const Skills = () => {
  return (
    <section id="skills" className="skills fade-up">
      <h2 className="section-title">Skills & Abilities</h2>

      <div className="skills-grid">
        <div className="skill"><SiC /><span>C</span></div>
        <div className="skill"><FaJava /><span>Java</span></div>
        <div className="skill"><SiJavascript /><span>JavaScript</span></div>
        <div className="skill"><SiPython /><span>Python</span></div>
        <div className="skill"><SiHtml5 /><span>HTML</span></div>
        <div className="skill"><SiCss3 /><span>CSS</span></div>
        <div className="skill"><SiBootstrap /><span>Bootstrap</span></div>
        <div className="skill"><SiReact /><span>React</span></div>
        <div className="skill"><SiNodedotjs /><span>Node.js</span></div>
        <div className="skill"><SiExpress /><span>Express.js</span></div>
        <div className="skill"><SiMongodb /><span>MongoDB</span></div>
        <div className="skill"><SiPostgresql /><span>PostgreSQL</span></div>
        <div className="skill"><span>SQL</span></div>
        <div className="skill"><SiGit /><span>Git</span></div>
        <div className="skill"><SiGithub /><span>GitHub</span></div>
        <div className="skill"><SiPostman /><span>Postman</span></div>
      </div>
    </section>
  );
};

export default Skills;
