import React from 'react';

function Projects() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>My Projects</h1>

      <div style={{ display: 'flex', gap: '20px', marginTop: '20px', flexWrap: 'wrap' }}>
        <div style={{ width: '250px', textAlign: 'center' }}>
          <img src="/project1.png" alt="Project 1" style={{ width: '100%', borderRadius: '8px' }} />
          <p>Project 1: This is an arduino project i created that served as a foot pedal for controlling the volume on your computer.
            Based on the inclination of the foot pedal it would either gradually turn the volume up or down and i still use this today.
          </p>
        </div>

        <div style={{ width: '250px', textAlign: 'center' }}>
          <img src="/project2.png" alt="Project 2" style={{ width: '100%', borderRadius: '8px' }} />
          <p>Project 2: This was my first introduction to flutter, following a guide i was able to make a very clean UI for a fitness app.
            This app would track your steps taken and calories burned within a day.
          </p>
        </div>

        <div style={{ width: '250px', textAlign: 'center' }}>
          <img src="/project3.png" alt="Project 3" style={{ width: '100%', borderRadius: '8px' }} />
          <p>Project 3: This was the first mobile app i created. It is a simple snakes and ladders game and though simple it was able to teach me a lot about mobile development.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Projects;