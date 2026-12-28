"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [hash, setHash] = useState("");

  useEffect(() => {
    const syncHash = () => setHash(window.location.hash || "");
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  return (
    <iframe
      src={`/mentorme-home.html${hash}`}
      title="MentorMe"
      style={{ width: "100%", height: "100vh", border: "0", display: "block" }}
    />
  );
}
