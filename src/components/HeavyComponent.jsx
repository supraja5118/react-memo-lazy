import React from "react";

function HeavyComponent() {
  console.log("🔥 Heavy Component Rendered");

  return (
    <div className="box">
      <h2>Heavy UI Section</h2>
      <p>This component is wrapped with React.memo</p>
    </div>
  );
}

export default React.memo(HeavyComponent);
