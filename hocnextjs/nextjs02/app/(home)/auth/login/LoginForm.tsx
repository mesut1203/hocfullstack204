"use client";

import { LoginAction } from "../../action/auth.action";

export default function LoginForm() {
  return (
    <div>
      <form action={LoginAction}>
        <div className="">
          <label htmlFor="">Email</label>
          <input
            type="text"
            placeholder="Email..."
            className="px-3 py-1 outline-none border-[#333] w-full rounded-md"
            name="email"
          />
        </div>
        <div className="">
          <label htmlFor="">Password</label>
          <input
            className="px-3 py-1 outline-none  border-[#333] w-full rounded-md"
            type="password"
            placeholder="Password"
            name="password"
          />
        </div>
        <button className="px-3 py-1 bg-green-600 text-white cursor-pointer rounded-md">
          Login
        </button>
      </form>
    </div>
  );
}
