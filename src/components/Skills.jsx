import React from "react";

const Skills = () => {
  return (
    <section className="sidebar">
      <h3 className="section-title">
        <i className="fas fa-code"></i> Technical Skills
      </h3>
      <div className="skills-section">
        <div className="skill-category animate-on-scroll animate-fade-in-up delay-100">
          <h4>Core Technologies</h4>
          <div>
            <span className="skill-tag animate-tag-delay-1">
              <i className="devicon-nextjs-original colored"></i> HTML
            </span>
            <span className="skill-tag animate-tag-delay-2">
              <i className="devicon-react-original colored"></i> CSS
            </span>
            <span className="skill-tag animate-tag-delay-3">
              <i className="devicon-typescript-plain colored"></i> JavaScript
            </span>
          </div>
        </div>

        <div className="skill-category animate-on-scroll animate-fade-in-up delay-200">
          <h5>Frontend</h5>
          <div>
            <span className="skill-tag animate-tag-delay-1">
              <i className="devicon-nextjs-original colored"></i> Next.js
            </span>
            <span className="skill-tag animate-tag-delay-2">
              <i className="devicon-react-original colored"></i> React.js
            </span>
            <span className="skill-tag animate-tag-delay-3">
              <i className="devicon-typescript-plain colored"></i> TypeScript
            </span>
            <span className="skill-tag animate-tag-delay-4">
              <i className="devicon-tailwindcss-plain colored"></i> Tailwind CSS
            </span>
          </div>
        </div>

        <div className="skill-category animate-on-scroll animate-fade-in-up delay-300">
          <h5>Backend</h5>
          <div className="">
            <span className="skill-tag animate-tag-delay-1">
              <i className="devicon-typescript-plain colored"></i> Node Js
            </span>
            <span className="skill-tag animate-tag-delay-2">
              <i className="devicon-javascript-plain colored"></i> Express Js
            </span>
          </div>
        </div>

        <div className="skill-category animate-on-scroll animate-fade-in-up delay-400">
          <h5>Mobile</h5>
          <div className="">
            <span className="skill-tag animate-tag-delay-1">
              <i className="devicon-javascript-plain colored"></i> React Native
            </span>
          </div>
        </div>

        <div className="skill-category animate-on-scroll animate-fade-in-up delay-500">
          <h5>Database</h5>
          <div className="">
            <span className="skill-tag animate-tag-delay-1">
              <i className="devicon-tailwindcss-plain colored">MongoDB</i>
            </span>
            <span className="skill-tag animate-tag-delay-2">
              <i className="devicon-tailwindcss-plain colored">MySQL</i>
            </span>
          </div>
        </div>

        <div className="skill-category animate-on-scroll animate-fade-in-up delay-600">
          <h4>Tools & Libraries</h4>
          <div className="skill-tags">
            <span className="skill-tag animate-tag-delay-1">
              <i className="devicon-git-plain colored"></i> Git
            </span>
            <span className="skill-tag animate-tag-delay-2">
              <i className="devicon-figma-plain colored"></i> Figma
            </span>
            <span className="skill-tag animate-tag-delay-3">
              <i className="devicon-graphql-plain colored"></i> GraphQL
            </span>
            <span className="skill-tag animate-tag-delay-4">
              <i className="fas fa-bolt"></i> Socket.io
            </span>
            <span className="skill-tag animate-tag-delay-5">
              <i className="fas fa-shield-alt"></i> NextAuth.js
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
