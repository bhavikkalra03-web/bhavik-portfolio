import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              BHAVIK
              <br />
              <span>KALRA</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>I am a</h3>
            <h2 className="landing-info-h2">
              <div className="landing-role-bg-0">Ai Builder</div>
              <div className="landing-role-bg-1">creative director</div>
              <div className="landing-role-bg-2">Performance Marketing Specialist</div>
              <div className="landing-role-bg-3">SEO Expert</div>
            </h2>
            <h2>
              <div className="landing-role-fg-0">Ai Builder</div>
              <div className="landing-role-fg-1">creative director</div>
              <div className="landing-role-fg-2">Performance Marketing Specialist</div>
              <div className="landing-role-fg-3">SEO Expert</div>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
