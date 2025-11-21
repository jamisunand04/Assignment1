import React from "react";

const TimelineIcon = ({ index, active }) => {
  return (
    <div className={"timeline-icon-wrapper" + (active ? " is-active" : "")}>
      <div className="timeline-icon-circle">{index + 1}</div>
    </div>
  );
};

export default TimelineIcon;
