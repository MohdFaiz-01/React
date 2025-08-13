import React from "react";
import ReactDOM from "react-dom/client";

// const heading = React.createElement("h1", {id: "heading", xyz: "abc"}, "Hello World from React!");

// console.log(heading);

// JSX (transpiled before it reaches the JS) -> Parcel -> Babel

// JSX => Babel transpiles it to React.createElement => ReactElement(JS Obj) => HTMLElement(render)
const Title = () => (<h1 className="heading">React using JSX!</h1>);  //React Element

// React Components
// Functional Components
const HeadingComponent = () => {
  return (
    <div id="container">
      <Title />
      <h1>React Functional Components</h1>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));

// root.render(heading);
root.render(<HeadingComponent />);
