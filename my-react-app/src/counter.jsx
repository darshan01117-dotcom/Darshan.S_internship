/*
import { useState, useEffect } from "react";

function Counter() {
    const [attendance, setAttendance] = useState(0);

    useEffect(() => {
        console.log("hi this is jathesh");
    }, [attendance]);

    function incrementAttendance() {
        setAttendance(attendance + 1);
    }

    return (
        <div>
            <h1>hi this is izhaan</h1>

            <h1>hi</h1>

            <h2>Attendance: {attendance}</h2>

            <button onClick={incrementAttendance}>
                Increment Attendance
            </button>
        </div>
    );
}

export default Counter;
*/


import { useEffect } from "react";

function Counter() {

    useEffect(() => {
        console.log("Hi from useEffect");

        const timer = setInterval(() => {
            console.log("HELLO Students");
        }, 1000);

        return () => {
            clearInterval(timer);
            console.log("Timer stopped");
        };

    }, []);

    return (
        <>
            <h1>Timer console</h1>
        </>
    );
}

export default Counter;
