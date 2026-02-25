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
