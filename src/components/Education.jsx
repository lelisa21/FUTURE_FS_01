import React from 'react'

const Education = () => {
  return (
    <section className="education-section">
                <div className="section-header">
                    <h2><i className="fas fa-graduation-cap"></i> Education & Certifications</h2>
                    <div className="accent-line"></div>
                </div>
                
                <div className="timeline">
         
                    <div className="timeline-item">
                        <div className="timeline-marker">
                            <i className="fas fa-certificate"></i>
                        </div>
                        <div className="timeline-content">
                            <div className="timeline-header">
                                <h3>Professional MERN-Stack Development</h3>
                                <span className="timeline-date">Aug 2025 - Dec 2025</span>
                            </div>
                            <p className="timeline-subtitle">ALX Africa | Certified Graduate</p>
                            <p className="timeline-desc">Mastered advanced MERN-Stack technologies including TypeScript, React Native, Next.js, and modern development workflows. Completed intensive project-based curriculum.</p>
                        </div>
                    </div>

 
                    <div className="timeline-item">
                        <div className="timeline-marker">
                            <i className="fas fa-university"></i>
                        </div>
                        <div className="timeline-content">
                            <div className="timeline-header">
                                <h3>BSc in Software Engineering</h3>
                                <span className="timeline-date">Expected Jun 2028</span>
                            </div>
                            <p className="timeline-subtitle">Addis Ababa Science and Technology University</p>
                            <p className="timeline-desc">Relevant coursework: Web Development, Database Management, Software Engineering. Academic Project: Bus Ticket Reservation System (C++ & MySQL).</p>
                        </div>
                    </div>

 
                    <div className="timeline-item">
                        <div className="timeline-marker">
                            <i className="fas fa-award"></i>
                        </div>
                        <div className="timeline-content">
                            <div className="timeline-header">
                                <h3>Web Development Certifications</h3>
                                <span className="timeline-date">2024</span>
                            </div>
                            <div className="certificates-list">
                                <div className="certificate-item">
                                    <i className="fas fa-check-circle"></i>
                                    <span>Responsive Web Design Certification – freeCodeCamp</span>
                                </div>
                                <div className="certificate-item">
                                    <i className="fas fa-check-circle"></i>
                                    <span>HTML, CSS & JavaScript Basics – Udemy</span>
                                </div>
                                <div className="certificate-item">
                                    <i className="fas fa-check-circle"></i>
                                    <span>GDG AASTU Hackathon Certification</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
  )
}

export default Education
