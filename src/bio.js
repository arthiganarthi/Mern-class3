import React from 'react';

function Bio() {
    const fname = "Arthigan";
    const lname = "Sathykumar";
    const element = React.createElement(
        "button",
        {
          className: "btn",
          onClick: () => alert("Clicked!"),
        },"Click me");
   
    

    return( 
        <div>
            <h1>My name is {fname} {lname}</h1>
            {element}
        </div>
    )
}
export default Bio;