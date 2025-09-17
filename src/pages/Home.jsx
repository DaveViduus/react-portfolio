import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <h1>Welcome to My Portfolio!</h1>
      <p className="mission">
        My Mission Statement!:
        I'm always looking to learn new skills, take on challenges, and grow both personally and professionally. 
        I want to make the most of my college years by exploring my interests, connecting with others, and building experiences that will help me succeed in the future.
      </p>
      <button onClick={() => navigate('/about')}>
        Learn More About Me
      </button>
    </div>
  );
}

export default Home;