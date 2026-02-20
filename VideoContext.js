import React, { createContext, useState, useContext } from 'react';

const VideoContext = createContext();

export const VideoProvider = ({ children }) => {
  const [positions, setPositions] = useState({});

  const setPositionForVideo = (videoUrl, position) => {
    setPositions(prev => ({ ...prev, [videoUrl]: position }));
  };

  const getPositionForVideo = (videoUrl) => {
    return positions[videoUrl] || 0;
  };

  return (
    <VideoContext.Provider value={{ getPositionForVideo, setPositionForVideo }}>
      {children}
    </VideoContext.Provider>
  );
};

export const useVideoContext = () => useContext(VideoContext);
