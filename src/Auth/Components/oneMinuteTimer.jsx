import React, { useState, useEffect } from 'react';

export default function OneMinuteTimer() {
    const [timeLeft, setTimeLeft] = useState(60);

    useEffect(() => {
        // Stop the timer when it reaches zero
        if (timeLeft <= 0) return;

        // Set up the interval
        const timerId = setInterval(() => {
            setTimeLeft(prevTime => prevTime - 1);
        }, 1000);
        return () => clearInterval(timerId);
    }, [timeLeft]);

    if (timeLeft === 0) {
        return (
            <div className="text-center text-xl font-mono text-red-500">
                your code is expire
            </div>
        );
    }

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    const formattedTime = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

    return (
        <div className="text-center text-2xl font-mono">
            {formattedTime}
        </div>
    );
}