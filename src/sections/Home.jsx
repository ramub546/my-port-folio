import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import "./Home.css";

const Home = () => {
  return (
    <section id="home" className="home">
      <div className="home-left">
        <h1>Hi There,</h1>
        <h2>I am <span>Ramu B</span></h2>

        <div className="icons">
          <a href="https://www.linkedin.com/in/ramu-b-59116928a" target="_blank">
            <FaLinkedin />
          </a>
          <a href="https://github.com/ramub546" target="_blank">
            <FaGithub />
          </a>
          <a href="https://leetcode.com/u/RAMUB18/" target="_blank">
            <SiLeetcode />
          </a>
          <a href="mailto:ramub9634@gmail.com">
            <FaEnvelope />
          </a>
        </div>
      </div>

      <div className="home-right">
        <img src="/Ramu.png" alt="Ramu" />
      </div>
    </section>
  );
};

export default Home;
