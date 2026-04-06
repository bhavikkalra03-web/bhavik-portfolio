import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Creative Director</h4>
                <h5>QNT Sports India</h5>
              </div>
              <h3>04/2025–Present</h3>
            </div>
            <p>
              Digital Marketing Executive, overseeing creative direction and 
              comprehensive marketing strategy for QNT India.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Paid Advertising & AI</h4>
                <h5>SelfEmployed | Flatsfixer</h5>
              </div>
              <h3>12/2023–06/2024</h3>
            </div>
            <p>
              Worked with 200+ AI Tools to optimize campaigns, audience 
              engagement, and creative assets. Specialized in Paid Advertising 
              and strategic marketing impact.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>SMM Intern</h4>
                <h5>Spark of Lights</h5>
              </div>
              <h3>07/2020–12/2023</h3>
            </div>
            <p>
              Managed digital presence across YouTube, Instagram, Threads, and LinkedIn. 
              Directed content strategy, including trend analysis and SEO optimization.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
