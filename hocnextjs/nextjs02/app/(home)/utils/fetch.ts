import { getAccessToken } from "../action/auth.action";
import { headers } from "next/headers";

export const fetchWrapper = async (
  url: string,
  options = {} as RequestInit,
) => {
  // Xử lý token
  const headerStore = await headers();
  const allHeader = new Headers(options.headers || {});
  //Xử lý thêm token
  const accessToken = await getAccessToken();

  if (accessToken || headerStore.get("x-token")) {
    allHeader.set(
      `Authorization`,
      `Bearer ${headerStore.get("x-token") || accessToken}`,
    );
  }

  console.log(allHeader);

  return fetch(url, {
    ...options,
    headers: allHeader,
  });
};
