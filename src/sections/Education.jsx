import "./Education.css";

const Education = () => {
  return (
    <section id="education" className="education fade-up">
      <h2 className="section-title">Education</h2>

      <div className="edu-container">
        <div className="edu-card">
          <h3>B.E in Computer Science and Engineering</h3>
          <p className="edu-inst">Maharaja Institute Of Technology, Mysore</p>
          <p className="edu-year">2022 – 2026</p>
          <p className="edu-score">CGPA: 8.55</p>
        </div>

        <div className="edu-card">
          <h3>Class XII</h3>
          <p className="edu-inst">Manasa PU College, Gundlupet</p>
          <p className="edu-year">2020 – 2022</p>
          <p className="edu-score">Percentage: 91%</p>
        </div>
      </div>
    </section>
  );
};

export default Education;
