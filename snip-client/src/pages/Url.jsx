import { useEffect, useState } from "react";
import { createUrl } from "../apis/url";
import axios from "axios";
// import { Links } from "react-router";

export default function Url() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  // const urlPayload = {
  //   url:"url"
  // }
  // console.log;
  const receivedUrl = `http://localhost:3000/api/url/${shortUrl}`;
  async function postUrl() {
    const data = {
      url: url,
    };
    const response = await axios.post(
      "http://localhost:3000/api/url/create",
      data,
    );
    console.log("response", response.data.nano_id);
    // const data = await response.json();
    // console.log("json",data);
    setShortUrl(response.data.nano_id);
  }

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
            {/* <button onClick={(e) => postUrl(e.target.value)}>Snip </button> */}
            <button onClick={postUrl}>Snip </button>
          </span>
        </div>
      </div>
      <div>
        <a href={receivedUrl}>{receivedUrl}</a>
      </div>
    </div>
  );
}
