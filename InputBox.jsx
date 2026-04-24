import React, { useState } from 'react';

function InputBox() {
  const [inputValue, setInputValue] = useState("");

  return (
    <div>
      <h1>InputBox</h1>

      <input
        type="text"
        value={inputValue}
        onChange={(event) => setInputValue(event.target.value)}
        placeholder="Enter your Subject"
      />

      <h1>{inputValue}</h1>

      <button onClick={() => setInputValue("")}>
        Reset
      </button>
    </div>
  );
}

export default InputBox;