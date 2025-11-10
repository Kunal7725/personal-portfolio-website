import React, { useEffect, useState } from 'react';

const LoadingScreen = () => {
  const [visibleElements, setVisibleElements] = useState({
    text: false,
    mainIcon: false,
    subIcons: [false, false, false],
    designerText: false
  });

  useEffect(() => {
    const showElement = (elementKey, delay = 0, index = null) => {
      setTimeout(() => {
        setVisibleElements(prev => {
          if (elementKey === 'subIcons' && index !== null) {
            const newSubIcons = [...prev.subIcons];
            newSubIcons[index] = true;
            return { ...prev, subIcons: newSubIcons };
          }
          return { ...prev, [elementKey]: true };
        });
      }, delay);
    };

    showElement('text', 0);
    showElement('mainIcon', 800);
    showElement('subIcons', 1600, 0);
    showElement('subIcons', 2000, 1);
    showElement('subIcons', 2400, 2);
    showElement('designerText', 2800);
  }, []);

  return (
    <div id="loading-screen">
      <div className="loading-content">
        <i className={`fa-solid fa-laptop-code fa-5x main-icon ${!visibleElements.mainIcon ? 'hidden' : 'fall'}`}></i>
        <h1 id="loading-text" className={`${!visibleElements.text ? 'hidden' : 'fall'}`}>MY PROFILE</h1>
        <div className="sub-icons">
          <i className={`fa-brands fa-github fa-2x ${!visibleElements.subIcons[0] ? 'hidden' : 'fall'}`}></i>
          <i className={`fa-solid fa-code fa-2x ${!visibleElements.subIcons[1] ? 'hidden' : 'fall'}`}></i>
          <i className={`fa-solid fa-user fa-2x ${!visibleElements.subIcons[2] ? 'hidden' : 'fall'}`}></i>
        </div>
        <h2 id="designer-text" className={`${!visibleElements.designerText ? 'hidden' : 'fall'}`}>Designed by Kunal</h2>
      </div>
    </div>
  );
};

export default LoadingScreen;