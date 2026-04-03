import React, { useRef, useState } from 'react';
import './VideoIntro.css';

interface VideoIntroProps {
  onVideoEnd: () => void;
}

const VideoIntro: React.FC<VideoIntroProps> = ({ onVideoEnd }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showSoundButton, setShowSoundButton] = useState(true);

  const handleEnableSound = () => {
    if (videoRef.current) {
      videoRef.current.muted = false;
      videoRef.current.volume = 1;
      setShowSoundButton(false);
    }
  };

  const handleVideoEnd = () => {
    onVideoEnd();
  };

  return (
    <div id="video-intro-container">
      <video ref={videoRef} id="introVideo" autoPlay muted playsInline onEnded={handleVideoEnd}>
        <source src="/src/assets/videos/intro-lifeisstrange.mp4" type="video/mp4" />
      </video>
      {showSoundButton && (
        <button id="enableSound" onClick={handleEnableSound}>
          Ativar som 🔊
        </button>
      )}
    </div>
  );
};

export default VideoIntro;
