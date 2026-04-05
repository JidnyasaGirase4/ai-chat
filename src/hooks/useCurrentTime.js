import { useEffect, useState } from 'react';

const MINUTE_IN_MS = 60000;

const getMsUntilNextMinute = () => {
  const now = new Date();
  return MINUTE_IN_MS - (now.getSeconds() * 1000 + now.getMilliseconds());
};

export const useCurrentTime = () => {
  const [currentTime, setCurrentTime] = useState(() => Date.now());

  useEffect(() => {
    let intervalId;
    let timeoutId;

    const startMinuteSync = () => {
      setCurrentTime(Date.now());

      timeoutId = window.setTimeout(() => {
        setCurrentTime(Date.now());
        intervalId = window.setInterval(() => {
          setCurrentTime(Date.now());
        }, MINUTE_IN_MS);
      }, getMsUntilNextMinute());
    };

    startMinuteSync();

    return () => {
      window.clearTimeout(timeoutId);
      window.clearInterval(intervalId);
    };
  }, []);

  return currentTime;
};
