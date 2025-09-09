import React, { useState } from "react";

function App() {
  // Step 1: Create state for input value
  const [name, setName] = useState("");

  // Step 2: Handle onChange event
  const handleChange = (event) => {
    setName(event.target.value); // updates state dynamically
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Form Example</h1>

      {/* Step 3: Input field with onChange */}
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={handleChange}
        style={{ padding: "10px", margin: "10px" }}
      />

      {/* Step 4: Display updated state */}
      <h2>Hello, {name}</h2>
    </div>
  );
}

export default App;