import { useState } from "react";
import axios from "axios";
export default function Register() {
  const[name,setName] = useState("");
  const[email,setEmail] = useState("");
  const[password,setPassword] = useState("");
  const[register,setRegister] = useState("");

    // const receivedUrl = `http://localhost:3000/api/url/${shortUrl}`;
    async function signUp() {
      const data = {
        name:name,
        email:email,
        password:password
      };
      const response = await axios.post(
        "http://localhost:3000/api/auth/sign-up",
        data,
      );
      console.log("response", response.data.nano_id);
      // const data = await response.json();
      // console.log("json",data);
      setRegister(response.data.nano_id);
    }
  
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="border-2 border-black  p-8 text-center w-full max-w-md">
        <h1 className="text-3xl font-bold">Start here</h1>
        <h2 className="mt-2">Please fill this!</h2>

        <div className="mt-4 flex gap-2 justify-center">
          <input
            className="border px-6 py-2 "
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="mt-4 flex gap-2 justify-center">
          <input
            className="border px-6 py-2 "
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="mt-4 flex gap-2 justify-center">
          <input
            className="border px-6 py-2 "
            placeholder="Set Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        
        <button className=" mt-4 border px-6 py-2 cursor-pointer " onClick={signUp}>Start</button>
      </div>
    </div>
  );
}
