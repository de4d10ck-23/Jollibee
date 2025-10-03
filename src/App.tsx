import { useState, useEffect } from "react";
import Header from "./components/Header";
import BodyStart from "./components/BodyStart";
import BodyContents from "./components/BodyContents";

function App() {
  const [action, setAction] = useState("start");

  return (
    <div className="App">
      <Header action={action} />
      {action === "start" ? (
        <BodyStart onClick={() => setAction("ordering")} /> // Attach onClick here
      ) : (
        <BodyContents></BodyContents>
      )}
    </div>
  );
}

export default App;
