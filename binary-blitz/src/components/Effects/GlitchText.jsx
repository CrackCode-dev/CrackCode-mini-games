import React from 'react';

const GlitchText = ({ 
  text, 
  className = '', 
  active = true 
}) => {
  return (
    <span 
      className={`
        glitch-text 
        ${active ? '' : 'no-glitch'}
        ${className}
      `}
      // data-text attribute is used by CSS ::before and ::after
      data-text={text}
    >
      {text}
    </span>
  );
};

export default GlitchText;
