import { useEffect, useState } from "react";
import { createUrl } from "../apis/url";

export default function Url() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  useEffect(() => {
    async function fetchUser() {
      const response = await fetch("/api/url/create");
      const data = await response.json();
      setUser(data);
    }
    fetchUser();
  }, []);
  return (
    <div>
      <div>
        <h1>Shorten a long link</h1>
        <h2>Turn unwieldy URLs into neat, shareable links in seconds.</h2>
        <div>
          <input
            placeholder="Paste url here"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          ></input>
          <span>
            <button onClick={setShortUrl}>Snip </button>
          </span>
        </div>
      </div>
      <div>{shortUrl}</div>
    </div>
  );
}
