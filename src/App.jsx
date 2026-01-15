import "./App.css";
import Competencies from "./components/Competencies";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
const App = () => {
  return (
    <div className="">
      <div className="container">
        <main className="main-content">
          <section className="summary-section">
            <div className="section-header">
              <div className="profile-section">
                <div className="photo-frame">
                  <img src= {null} alt="Lelisa H." />
                  <div className="photo-overlay"></div>
                </div>
                <div className="profile-info">
                  <h1 className="name">Lelisa H.</h1>
                  <p className="title">MERN-Stack Developer</p>
                </div>
              </div>
            </div>
              <h2>
                <i className="fas fa-user-circle"></i>ABOUT ME
              </h2>
              <div className="accent-line"></div>
            <div className="summary-content">
              <p>
                Passionate <strong>MERN-Stack Developer</strong> specializing in
                building elegant, performant web applications with modern
                JavaScript ecosystems. Expert in transforming complex problems
                into intuitive, user-centric solutions. Currently pursuing
                Software Engineering while actively contributing to innovative
                projects using cutting-edge technologies.
              </p>
              <div className="highlight-box">
                <i className="fas fa-lightbulb"></i>
                <p>
                  Strong focus on <strong>clean architecture</strong>,{" "}
                  <strong>responsive design</strong>, and{" "}
                  <strong>real-time functionality</strong>. Eager to collaborate
                  in dynamic teams to create impactful digital experiences.
                </p>
              </div>
            </div>
          </section>

       <Skills />
       <Projects />
       <Education />
       <Competencies />

          <section id="contact">
            <h3>Let's Connect</h3>
            <button>Get in Touch</button>
          </section>
        </main>
      </div>

      <footer className="footer">
        <div className="footer-content">
          <p className="footer-text">
            © {new Date().getFullYear()} Lelisa H. All Steps Recorded.
          </p>
          <div className="footer-links">
            <a
              href="https://github.com/lelisa21"
              target="_blank"
              className="footer-link"
            >
              <i className="fab fa-github"></i>
            </a>
            <a href="#https://linkedin.com/in/lelisa21" className="footer-link">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="#" className="footer-link">
              <i className="fas fa-envelope"></i>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
