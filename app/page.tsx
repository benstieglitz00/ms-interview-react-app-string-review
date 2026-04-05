"use client";

import { useState } from "react";

function getMaxString(inputString: string): string {
  let firstLoopResult = "";
  let finalLoopResult = "";

  for (let i = 0; i < inputString.length; i++) {
    const currentChar = inputString[i];

    if (firstLoopResult.includes(currentChar)) {
      if (firstLoopResult.length > finalLoopResult.length) {
        finalLoopResult = firstLoopResult;
      }

      const duplicateIndex = firstLoopResult.indexOf(currentChar);
      firstLoopResult = firstLoopResult.substring(duplicateIndex + 1);
    }

    firstLoopResult += currentChar;

    if (firstLoopResult.length > finalLoopResult.length) {
      finalLoopResult = firstLoopResult;
    }
  }

  return finalLoopResult;
}

export default function Home() {
  const [inputValue, setInputValue] = useState("");
  const [result, setResult] = useState("");
  const [resultLength, setResultLength] = useState(0);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); // prevents page reload

    const maxString = getMaxString(inputValue);
    setResult(maxString);
    setResultLength(maxString.length);
    setInputValue("");
  }

  return (
    <main style={{ padding: "24px", fontFamily: "Arial, sans-serif" }}>
      <h1>Max String Finder</h1>

      {/* ✅ FORM ADDED HERE */}
      <form onSubmit={handleSubmit} style={{ marginTop: "16px" }}>
        <label htmlFor="inputText">Enter text:</label>
        <br />

        <input
          id="inputText"
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          style={{
            marginTop: "8px",
            padding: "8px",
            width: "300px",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />

        <button
          type="submit" // 🔥 important
          style={{
            marginTop: "16px",
            marginLeft: "10px",
            padding: "8px 16px",
            border: "1px solid #ccc",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Submit
        </button>
      </form>

      <div style={{ marginTop: "24px" }}>
        <p>
          <strong>String Result:</strong> {result}
        </p>
        <p>
          <strong>String Result Length:</strong> {resultLength}
        </p>
      </div>
    </main>
  );
}