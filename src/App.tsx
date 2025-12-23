import { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
  const [time, setTime] = useState<Date>(new Date());
  const [showSeconds, setShowSeconds] = useState<boolean>(true);
  const [isSmooth, setIsSmooth] = useState<boolean>(true);
  const [clockSize, setClockSize] = useState<number>(350);
  const clockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let animationId: number;
    let intervalId: number;

    const updateTime = () => {
      setTime(new Date());
    };

    if (isSmooth) {
      const animate = () => {
        updateTime();
        animationId = requestAnimationFrame(animate);
      };
      animationId = requestAnimationFrame(animate);
    } else {

      intervalId = setInterval(updateTime, 1000);
    }

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [isSmooth]);

  const hours = time.getHours() % 12;
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();
  const hourRotation = (hours * 30) + (minutes * 0.5); 
  const minuteRotation = (minutes * 6) + (seconds * 0.1); 
  const secondRotation = seconds * 6; 

  const numbers = Array.from({ length: 12 }, (_, i) => i + 1);

  const formatTime = () => {
    const hours24 = time.getHours();
    const hours12 = hours24 % 12 || 12;
    const ampm = hours24 >= 12 ? 'PM' : 'AM';
    const minutesStr = minutes.toString().padStart(2, '0');
    const secondsStr = seconds.toString().padStart(2, '0');

    return {
      hours12: hours12.toString().padStart(2, '0'),
      hours24: hours24.toString().padStart(2, '0'),
      minutes: minutesStr,
      seconds: secondsStr,
      ampm
    };
  };

  const formattedTime = formatTime();

  const formatDate = () => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

    const dayName = days[time.getDay()];
    const monthName = months[time.getMonth()];
    const date = time.getDate();
    const year = time.getFullYear();

    return `${dayName}, ${monthName} ${date}, ${year}`;
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Analog Clock</h1>
        <p className="subtitle">React + Vite + TypeScript + Css</p>
      </header>

      <main className="main-content">
        <div className="clock-section">
          <div
            className="analog-clock"
            ref={clockRef}
            style={{ width: `${clockSize}px`, height: `${clockSize}px` }}
          >

            <div className="clock-face">

              <div className="clock-center"></div>


              {Array.from({ length: 60 }).map((_, i) => (
                <div
                  key={`marker-${i}`}
                  className={`hour-marker ${i % 5 === 0 ? 'major' : 'minor'}`}
                  style={{ transform: `rotate(${i * 6}deg)` }}
                />
              ))}

              {numbers.map((number) => {
                const angle = (number - 3) * 30;
                const rad = (angle * Math.PI) / 180;
                const radius = clockSize * 0.35;
                const x = Math.sin(rad) * radius;
                const y = -Math.cos(rad) * radius;

                return (
                  <div
                    key={number}
                    className="clock-number"
                    style={{
                      transform: `translate(${x}px, ${y}px)`,
                      fontSize: `${clockSize * 0.07}px`
                    }}
                  >
                    {number}
                  </div>
                );
              })}

              <div
                className="hand hour-hand"
                style={{
                  transform: `rotate(${hourRotation}deg)`,
                  height: `${clockSize * 0.2}px`,
                  width: `${clockSize * 0.012}px`,
                  top: `calc(50% - ${clockSize * 0.2}px)`,
                  left: `calc(50% - ${clockSize * 0.006}px)`
                }}
              />

              <div
                className="hand minute-hand"
                style={{
                  transform: `rotate(${minuteRotation}deg)`,
                  height: `${clockSize * 0.3}px`,
                  width: `${clockSize * 0.008}px`,
                  top: `calc(50% - ${clockSize * 0.3}px)`,
                  left: `calc(50% - ${clockSize * 0.004}px)`
                }}
              />

              {showSeconds && (
                <div
                  className="hand second-hand"
                  style={{
                    transform: `rotate(${secondRotation}deg)`,
                    height: `${clockSize * 0.35}px`,
                    width: `${clockSize * 0.004}px`,
                    top: `calc(50% - ${clockSize * 0.35}px)`,
                    left: `calc(50% - ${clockSize * 0.002}px)`
                  }}
                />
              )}
            </div>
          </div>

          <div className="digital-display">
            <div className="digital-time">
              <span className="time-segment hours">{formattedTime.hours12}</span>
              <span className="time-separator">:</span>
              <span className="time-segment minutes">{formattedTime.minutes}</span>
              {showSeconds && (
                <>
                  <span className="time-separator">:</span>
                  <span className="time-segment seconds">{formattedTime.seconds}</span>
                </>
              )}
              <span className="ampm">{formattedTime.ampm}</span>
            </div>
            <div className="digital-date">{formatDate()}</div>
          </div>
        </div>

        <div className="controls">
          <div className="control-group">
            <h3>Clock Settings</h3>
            <div className="control-buttons">
              <button
                className={`control-btn ${showSeconds ? 'active' : ''}`}
                onClick={() => setShowSeconds(!showSeconds)}
              >
                {showSeconds ? 'Hide Seconds' : 'Show Seconds'}
              </button>

              <button
                className={`control-btn ${isSmooth ? 'active' : ''}`}
                onClick={() => setIsSmooth(!isSmooth)}
              >
                {isSmooth ? 'Smooth Motion' : 'Tick Motion'}
              </button>
            </div>
          </div>

          <div className="control-group">
            <h3>Clock Size</h3>
            <div className="size-controls">
              <button
                className="size-btn"
                onClick={() => setClockSize(prev => Math.max(250, prev - 50))}
              >
                Smaller
              </button>
              <span className="size-value">{clockSize}px</span>
              <button
                className="size-btn"
                onClick={() => setClockSize(prev => Math.min(500, prev + 50))}
              >
                Larger
              </button>
            </div>
          </div>
        </div>

        <div className="info-panel">
          <h3>Clock Details</h3>
          <div className="info-grid">
            <div className="info-item">
              <div className="info-label">Current Time</div>
              <div className="info-value">
                {formattedTime.hours24}:{formattedTime.minutes}:{formattedTime.seconds}
              </div>
            </div>
            <div className="info-item">
              <div className="info-label">Hour Hand</div>
              <div className="info-value">{hourRotation.toFixed(1)}°</div>
            </div>
            <div className="info-item">
              <div className="info-label">Minute Hand</div>
              <div className="info-value">{minuteRotation.toFixed(1)}°</div>
            </div>
            <div className="info-item">
              <div className="info-label">Second Hand</div>
              <div className="info-value">{secondRotation.toFixed(1)}°</div>
            </div>
          </div>
        </div>
      </main>

      <footer className="footer">
        <p>Analog Clock • React + Vite + TypeScript • Built with useState, useEffect, requestAnimationFrame</p>
      </footer>
    </div>
  );
}

export default App;