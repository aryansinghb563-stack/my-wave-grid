import React, { useState, useEffect } from 'react';
import Square from '../Square';
import './Grid.css';

const rows = 15;
const cols = 20;

const Grid = () => {
  const [wavePosition, setWavePosition] = useState(0);
  const [direction, setDirection] = useState(1);
  const [colorIndex, setColorIndex] = useState(0);

  const colors = [
    '#00ff00', // Green
    '#0000ff', // Blue
    '#ff00ff', // Magenta
    '#ffff00', // Yellow
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setWavePosition((prevPos) => {
        let newPos = prevPos + direction;

        if (newPos >= cols - 1) {
          setDirection(-1);
          newPos = cols - 1;
          setColorIndex((prevIndex) => (prevIndex + 1) % colors.length);
        } else if (newPos <= 0) {
          setDirection(1);
          newPos = 0;
          setColorIndex((prevIndex) => (prevIndex + 1) % colors.length);
        }
        return newPos;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [direction, colors.length]);

  const getSquareColor = (col) => {
    let color = '#000';
    if (col === wavePosition) {
      color = colors[colorIndex];
    } else if (Math.abs(col - wavePosition) < 3) {
      const distance = Math.abs(col - wavePosition);
      const alpha = 1 - (distance / 3);
      const baseColor = colors[colorIndex];
      const r = parseInt(baseColor.slice(1, 3), 16);
      const g = parseInt(baseColor.slice(3, 5), 16);
      const b = parseInt(baseColor.slice(5, 7), 16);
      color = `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }
    return color;
  };

  return (
    <div className="grid">
      {Array.from({ length: rows }).map((_, row) => (
        <React.Fragment key={row}>
          {Array.from({ length: cols }).map((_, col) => (
            <Square key={`${row}-${col}`} color={getSquareColor(col)} />
          ))}
        </React.Fragment>
      ))}
    </div>
  );
};

export default Grid;
