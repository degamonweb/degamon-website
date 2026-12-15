"use client";

export const getCookie = (name: string) => {
  const nameEQ = name + "=";
  const decodedCookie = decodeURIComponent(document.cookie); // Decode URI components
  const ca = decodedCookie.split(";"); // Split the string into an array of name-value pairs

  for (let i = 0; i < ca.length; i++) {
    let c = ca[i];
    while (c.charAt(0) === " ") {
      c = c.substring(1); // Remove leading spaces
    }
    if (c.indexOf(nameEQ) === 0) {
      return c.substring(nameEQ.length, c.length); // Return the value
    }
  }
  return ""; // Return empty string if not found
};

/**
 * Mengembalikan nama semua cookie yang tersimpan di browser.
 */
export const getCookieNames = (): string[] => {
  if (typeof document === "undefined" || document.cookie.length === 0) {
    return [];
  }
  return document.cookie
    .split(";")
    .map((pair) => pair.split("=")[0].trim())
    .filter((name) => name.length > 0);
};

/**
 * Menghapus cookie. Karena cookie pihak ketiga seperti `_ga` bisa dipasang pada
 * domain induk, penghapusan dicoba pada host saat ini dan semua domain induknya.
 * @param {string} name Nama cookie yang akan dihapus.
 */
export const deleteCookie = (name: string) => {
  if (typeof document === "undefined") return;
  const expired = "; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
  const hostParts = window.location.hostname.split(".");

  document.cookie = name + "=" + expired;
  for (let i = 0; i < hostParts.length - 1; i++) {
    const domain = hostParts.slice(i).join(".");
    document.cookie = `${name}=${expired}; domain=${domain}`;
    document.cookie = `${name}=${expired}; domain=.${domain}`;
  }
};

/**
 * Sets a cookie with a given name, value, and expiration days.
 * @param {string} name The name of the cookie.
 * @param {string} value The value to store in the cookie. This will be URI encoded.
 * @param {number} [days] The number of days until the cookie expires. If not set, it is a session cookie.
 */
export const setCookie = (name: string, value: string, days: number) => {
  if (typeof window === "undefined") return;
  let expires = "";
  if (days) {
    const date = new Date();
    // Calculate expiration date in milliseconds
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    // Format the date to a UTC string as required by the cookie standard
    expires = "; expires=" + date.toUTCString();
  }
  // Set the cookie, ensuring the value is URI encoded and a default path is set
  document.cookie =
    name + "=" + encodeURIComponent(value) + expires + "; path=/";
};
