import React from "react";

const Slide = ({ slide }) => {
  return (
    <div className="timeline-slide">
      <div className="slide-left">
        <p className="slide-eyebrow">Hello</p>
        <h2 className="slide-title">{slide.title}</h2>
        <h3 className="slide-subtitle">{slide.subtitle}</h3>
        <p className="slide-text">{slide.text}</p>
      </div>

      <div className="slide-right">
        <div className="slide-image-placeholder"></div>
      </div>
    </div>
  );
};

export default Slide;
