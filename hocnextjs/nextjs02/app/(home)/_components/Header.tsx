"use client";
import Link from "next/link";
import { use, useEffect, useState } from "react";
import { logout } from "../action/auth.action";
import { usePathname } from "next/navigation";
import { MainContext } from "./MainProvider";
import { getUser } from "../service/auth.service";

export default function Header() {
  const [user, setUser] = useState({} as { fullName: string });
  const [isAuthenicated, setAuthenicated] = useState(false);
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();
  const { cart } = use(MainContext);
  useEffect(() => {
    //Gọi lên next server (server action)
    const refetchUser = async () => {
      const user = await getUser();
      if (user) {
        setUser(user);
        setAuthenicated(true);
      } else {
        setAuthenicated(false);
        setUser({} as { fullName: string });
      }
      console.log(user);

      setLoading(false);
    };
    refetchUser();
  }, [pathname]);

  const handleLogout = async () => {
    await logout();
  };

  return (
    <div>
      <header className="flex justify-between items-center max-w-300 mx-auto">
        <h1 className="text-3xl">Unicode</h1>
        <ul className="flex gap-3">
          <li>
            <Link href={"/"}>Home</Link>
          </li>
          <li>
            <Link href={"/about"}>About</Link>
          </li>
          <li>
            <Link href={"/products"}>Product</Link>
          </li>
          <li>
            <Link href={"/cart"}>Cart: {cart}</Link>
          </li>
          {loading ? (
            <li>Loading...</li>
          ) : isAuthenicated ? (
            <>
              <li>Chào: {user.fullName}</li>
              <li>
                <button onClick={handleLogout}>Logout</button>
              </li>
            </>
          ) : (
            <li>
              <Link href={"/auth/login"}>Login</Link>
            </li>
          )}
        </ul>
      </header>
      r
    </div>
  );
}
