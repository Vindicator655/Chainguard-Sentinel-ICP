import React, { useState } from "react";

const API_SCANS = "/api/scans";

function ScanForm() {
  const [url, setUrl] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch(API_SCANS, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });
    if (res.ok) {
      const scan = await res.json();
      setMessage(`Scan for ${scan.url} created! ✅`);
    } else {
      setMessage("Failed to submit scan ❌");
    }
    setUrl("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        id="scanUrl"
        type="text"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Enter dApp URL"
        required
      />
      <button type="submit">Scan</button>
      {message && <div>{message}</div>}
    </form>
  );
}

export default ScanForm;