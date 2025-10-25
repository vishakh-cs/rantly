

import React from "react";
import "./whatmakesdifferent.css";

const WhatmakesDifferent = () => {
  const points = [
    {
      heading: "Point1",
      content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
    },
    {
      heading: "Point2",
      content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
    },
    {
      heading: "Point3",
      content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
    },
    {
      heading: "Point4",
      content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
    },
    {
      heading: "Point5",
      content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
    },
    {
      heading: "Point6",
      content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
    },
  ];

  return (
    <div className="different-wrapper">
      <div className="heading">What makes us different</div>
      {points.map((point, index) => (
        <div className="points" key={index}>
          <div className="point-heading mt-2">{point.heading}</div>
          <div className="point-content">{point.content}</div>
        </div>
      ))}
    </div>
  );
};

export default WhatmakesDifferent;
