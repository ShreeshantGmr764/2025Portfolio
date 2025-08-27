import React, { useEffect, useState } from 'react';

const MouseFollower = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div 
      className="pointer-events-none fixed inset-0 z-50"
      style={{ perspective: '500px' }}
    >
      <div
        className="absolute h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/20 blur-md"
        style={{
          left: position.x,
          top: position.y,
          transform: `translate(-50%, -50%)`,
          transition: 'all 0.15s ease-out',
        }}
      />
      <div
        className="absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/40"
        style={{
          left: position.x,
          top: position.y,
          transform: `translate(-50%, -50%)`,
          transition: 'all 0.1s ease-out',
        }}
      />
    </div>
  );
};

export default MouseFollower;
