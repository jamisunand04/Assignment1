import React, { useState } from "react";
import SLIDES from "./TimelineData";
import Slide from "./Slide";
import "./TimelineSection.css";

const TimelineSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="timeline-section-wrapper">
      <div className="timeline-sticky">
        <div className="timeline-inner">
          
          {/* Lines */}
          <div className="timeline-vertical-line" />
          <div className="timeline-horizontal-line" />

          {/* Buttons / icons */}
          <div className="timeline-icons-track" style={{ transform: `translateX(-${activeIndex * 30}%)` }}>
            {SLIDES.map((_, idx) => (
              <button
                key={idx}
                className={"timeline-icon-wrapper" + (idx === activeIndex ? " is-active" : "")}
                onClick={() => setActiveIndex(idx)}
              >
                <div className="timeline-icon-circle">{idx + 1}</div>
              </button>
            ))}
          </div>

          {/* Slide shown by button click */}
          <div className="timeline-content-wrapper">
            <div
              className="timeline-slides"
              style={{ transform: `translateY(-${activeIndex * 100}vh)` }}
            >
              {SLIDES.map((slide, idx) => (
                <Slide key={idx} slide={slide} />
              ))}
            </div>
          </div>

        </div>
      </div>
      <div></div>
    </section>
  );
};

export default TimelineSection;