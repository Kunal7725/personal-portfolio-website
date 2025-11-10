import React, { useEffect, useState } from 'react';

const Home = () => {
  const [displayedText, setDisplayedText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const words = ["Frontend Developer", "UI/UX Designer", "Web Enthusiast", "React Developer"];

  useEffect(() => {
    const type = () => {
      const currentWord = words[wordIndex];
      
      if (!isDeleting && charIndex < currentWord.length) {
        setDisplayedText(currentWord.substring(0, charIndex + 1));
        setCharIndex(prev => prev + 1);
      } else if (isDeleting && charIndex > 0) {
        setDisplayedText(currentWord.substring(0, charIndex - 1));
        setCharIndex(prev => prev - 1);
      } else {
        setIsDeleting(!isDeleting);
        if (!isDeleting) {
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    };

    const speed = isDeleting ? 50 : 100;
    const delay = !isDeleting && charIndex === words[wordIndex].length ? 1000 : speed;
    
    const timer = setTimeout(type, delay);
    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, wordIndex, words]);

  return (
    <section className="home" id="home">
      <p className="home-p">
        <span className="home-s">. </span>Available for freelance work
      </p>
      <div className="home-container">
        <div className="home-section">
          <div className="info-home">
            <h1>Hi, I'm Kunal</h1>
            <h3>{displayedText}<span className="cursor">|</span></h3>
            <div className="info-p">
              <p>I create beautiful, functional, and user-centered digital experiences. With </p>
              <p>1+ years of experience in web Development, I bring ideas to life through </p>
              <p>clean code and thoughtful design</p>
            </div>
            <div className="info-p2">
              <p><i className="fa-solid fa-location-dot"></i> Based in India</p>
              <p><i className="fa-solid fa-briefcase"></i> Available Now</p>
            </div>
            <div className="btnn">
              <button className="btn-home1"><i className="fa-solid fa-arrow-right"></i> Hire Me</button>
              <button className="btn-home2"><i className="fa-solid fa-download"></i> Download CV</button>
            </div>
            <div className="hhr">
              <hr />
            </div>
            <div className="follow">
              <p className="followw">Follow me:</p>
              <ul>
                <li><a href="#"><i className="fa-brands fa-github"></i></a></li>
                <li><a href="#"><i className="fa-brands fa-discord"></i></a></li>
                <li><a href="#"><i className="fa-brands fa-linkedin"></i></a></li>
                <li><a href="#"><i className="fa-brands fa-instagram"></i></a></li>
              </ul>
            </div>
          </div>
        </div>
        <img src="img (1).jpg" alt="Profile" />
      </div>
    </section>
  );
};

export default Home;