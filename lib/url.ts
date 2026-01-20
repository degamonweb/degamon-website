import { headers } from "next/headers";

export const getBaseURL = async () => {
  const heads = await headers();
  const host = heads.get("host");
  const proto = heads.get("x-forwarded-proto") || "http";
  return `${proto}://${host}`;
};
