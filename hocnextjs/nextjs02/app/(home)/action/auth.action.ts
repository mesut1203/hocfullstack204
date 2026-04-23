"use server";

import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { fetchWrapper } from "../utils/fetch";

export const LoginAction = async (formData: FormData) => {
  const email = formData.get("email");
  const password = formData.get("password");
  const response = await fetch(`${process.env.SERVER_API}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });
  const data = await response.json();
  const cookiesStore = await cookies();
  cookiesStore.set(`accessToken`, data.accessToken, {
    httpOnly: true,
    maxAge: 3600,
  });
  cookiesStore.set(`refreshToken`, data.refreshToken, {
    httpOnly: true,
    maxAge: 3600,
  });
  return redirect(`/`);
};

export const getCurrentUser = async () => {
  const response = await fetchWrapper(`${process.env.SERVER_API}/profile/me`);

  if (response.status === 401) {
    //Refresh
    const refreshStatus = await makeRefreshToken();
    return refreshStatus;
  }
  const data = await response.json();
  return data.user;
};

export const getAccessToken = async () => {
  const cookiesStore = await cookies();
  const accessToken = cookiesStore.get("accessToken")?.value;
  return accessToken;
};

export const logout = async () => {
  const cookiesStore = await cookies();
  const accessToken = cookiesStore.get("accessToken")?.value;
  if (!accessToken) {
    return;
  }
  fetch(`${process.env.SERVER_API}/auth/logout`, {
    method: "POST",
    headers: {
      Authorization: `Bearez ${accessToken}`,
    },
  });
  cookiesStore.delete(`accessToken`);
  cookiesStore.delete(`refreshToken`);
  return redirect("/auth/login");
};

export const makeRefreshToken = async () => {
  const cookiesStore = await cookies();
  const refreshToken = cookiesStore.get("refreshToken")?.value;
  if (!refreshToken) {
    return false;
  }
  const response = await fetch(`${process.env.SERVER_API}/auth/refresh`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ refreshToken }),
  });

  if (!response.ok) {
    return false;
  }
  const { accessToken: newAccessToken, refreshToken: newRefreshToken } =
    await response.json();

  cookiesStore.set(`accessToken`, newAccessToken, {
    httpOnly: true,
    maxAge: 3600,
  });
  cookiesStore.set(`refreshToken`, newRefreshToken, {
    httpOnly: true,
    maxAge: 3600,
  });
  return {
    newAccessToken,
  };
};
