import React, { useEffect, useState} from 'react';

function Updatepage() {
    const [currentTime, setcurrentTime] = useState(new Date().toLocaleTimeString());

    useEffect( () => {
        const timer = setInterval(
            () => {
                setcurrentTime(new Date().toLocaleTimeString());
            },1000);
            return () => clearInterval(timer);
    },[]);

    return(
        <div>
            <h1>Welcome to the React TimeZone</h1>
            <p>Current Time:{currentTime}</p>
        </div>
    );
}
export default Updatepage;