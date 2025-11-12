import React from 'react'
import { useRef } from 'react';
import { useState } from 'react';

const App = () => {
  const [fileDescription, setFileDescription] = useState("");
  const [error, setError] = useState("");

  const fileInputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault(); 

    const fileInput = fileInputRef.current;
    const files = fileInput.files;

    if (!files || files.length === 0) {
      setError("Please select a file before submitting.");
      return;
    }

    setError(""); 

    const selectedFile = files[0];

    console.log("File Description (controlled):", fileDescription);
    console.log("Selected File (uncontrolled):", selectedFile);

    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append("description", fileDescription);

    console.log("FormData ready for upload!");
  };

  return (
    <div className="app-container">
      <h1>Profile Photo & Document Uploader</h1>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="description">File Description:</label>
          <input
            type="text"
            id="description"
            value={fileDescription}
            onChange={(e) => setFileDescription(e.target.value)}
            placeholder="Enter a short description"
          />
        </div>

        <div className="form-group">
          <label htmlFor="file">Select File:</label>
          <input type="file" id="file" ref={fileInputRef} />
        </div>

        {error && <p className="error-text">{error}</p>}

        <button type="submit">Upload</button>
      </form>
    </div>
  );
}


export default App