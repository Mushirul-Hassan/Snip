export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="border-2 border-black  p-8 text-center w-full max-w-md">
        <h1 className="text-3xl font-bold">Resume</h1>
        <h2 className="mt-2">Continue your work!</h2>

        <div className="mt-4 flex gap-2 justify-center">
          <input
            className="border px-6 py-2 "
            placeholder="Your Email"
            // value={url}
            // onChange={(e) => setUrl(e.target.value)}
          />
        </div>
        <div className="mt-4 flex gap-2 justify-center">
          <input
            className="border px-6 py-2 "
            placeholder="Set Password"
            // value={url}
            // onChange={(e) => setUrl(e.target.value)}
          />
        </div>

        <button className=" mt-4 border px-6 py-2 cursor-pointer ">
          Resume
        </button>
        {/* </div> */}

        {/* {shortUrl && (
          <div className="mt-4">
            <a className="break-all" href={receivedUrl}>{receivedUrl}</a>
          </div>
        )} */}
      </div>
    </div>
  );
}
