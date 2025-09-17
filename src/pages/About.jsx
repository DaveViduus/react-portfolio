import React from 'react';
import profilePic from '../assets/profile.jpg';
import resume from '../assets/resume.pdf';

function About() {
  return (
    <div className="content about-page">
      <h1>About Me</h1>
      <img src={profilePic} alt="My Profile" className="profile-pic" />
      <p>
        Hi! I'm David Culford. I enjoy coding and learning to create new projects such as websites or games. I really enjoy reading and am a huge lord of the rings nerd. And I love hockey and teaching my nephew how to skate and learn hockey.
      </p>
      <a href={resume} target="_blank" rel="noopener noreferrer">
        <button>View Resume</button>
      </a>
    </div>
  );
}

export default About;