import React from 'react'

const Competencies = () => {
  return (
               <section className="soft-skills-section">
                <div className="section-header">
                    <h2><i className="fas fa-brain"></i> Core Competencies</h2>
                    <div className="accent-line"></div>
                </div>
                <div className="competencies-grid">
                    <div className="competency-item">
                        <div className="competency-icon">
                            <i className="fas fa-puzzle-piece"></i>
                        </div>
                        <h4>Problem Solving</h4>
                        <p>Transforming complex challenges into elegant solutions</p>
                    </div>
                    <div className="competency-item">
                        <div className="competency-icon">
                            <i className="fas fa-users"></i>
                        </div>
                        <h4>Collaboration</h4>
                        <p>Thriving in team environments, effective communication</p>
                    </div>
                    <div className="competency-item">
                        <div className="competency-icon">
                            <i className="fas fa-rocket"></i>
                        </div>
                        <h4>Fast Learning</h4>
                        <p>Quick adoption of new technologies and frameworks</p>
                    </div>
                </div>
            </section>
  )
}

export default Competencies
