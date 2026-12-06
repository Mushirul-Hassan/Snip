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
    <div className="min-h-screen flex items-center justify-center">
      <div className="border-2 border-black  p-8 text-center w-full max-w-md">
        <h1 className="text-3xl font-bold">Shorten a long link</h1>
        <h2 className="mt-2">
          Turn unwieldy URLs into neat, shareable links in seconds.
        </h2>

        <div className="mt-4 flex gap-2 justify-center">
          <input
            className="border px-3 py-2 "
            placeholder="Paste url here"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <button className="border px-4 py-2 cursor-pointer" onClick={postUrl}>
            Snip
          </button>
        </div>

        {shortUrl && (
          <div className="mt-4">
            <a className="break-all" href={receivedUrl}>{receivedUrl}</a>
          </div>
        )}
      </div>
    </div>
  );
}
