import React from 'react';
import favimg from'./car1.jpg';


function App() {
  const message = 'Hello,JSX !';
  const paragraph ="This is a JSX paragraph.";
  const name ="Arthigan"
  const PI = 3.14159;
  const description = `The value of PI is approximately ${PI}.`;
  const fav = <img src={favimg} alt=" Image" />;
  const element = React.createElement(
    "button",
    {
      className: "btn",
      onClick: () => alert("Clicked!"),
    },"Click me");

  // const Welcome = ( props) => {
  //   return <div>{props.children}</div>
  // }

  return (

 

    <div>
      <h1>{message}</h1>
      <p>{paragraph}</p>
      <p>{name}</p>
      <p>{description}</p>
      {element}
      {/* {fav} */}

   {/* <button type="button" onClick="alert('Hello World!')">Click Me</button> */}
    </div>
  )
  // return (
  //   <Welcome>
  //   <ul>
  //     <li>
  //       <a href='#Home'>Home</a>
  //     </li>
  //     <li>
  //       <a href='#about'>About</a>
  //     </li>
  //     <li>
  //       <a href='#content'>Content</a>
  //     </li>
  //   </ul>
  // </Welcome>
  // )
    
}

export default App;
