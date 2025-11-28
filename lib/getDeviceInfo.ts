export function getDeviceInfo() {
  if (typeof navigator === "undefined") {
    return {
      device_type: "Unknown",
      browser: "Unknown",
      platform: "Unknown",
    };
  }

  const ua = navigator.userAgent || "";

  let browser = "Other";
  if (ua.includes("Chrome")) browser = "Chrome";
  else if (ua.includes("Safari")) browser = "Safari";
  else if (ua.includes("Firefox")) browser = "Firefox";
  else if (ua.includes("Edg")) browser = "Edge";

  return {
    device_type: /mobile/i.test(ua) ? "Mobile" : /tablet/i.test(ua) ? "Tablet" : "Desktop",
    browser,
    platform: navigator.platform || "Unknown",
  };
}
