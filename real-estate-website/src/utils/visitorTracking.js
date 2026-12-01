
const API_URL = "http://localhost:5000/api/visitors/track";

// Generate or retrieve a visitor ID
export const getVisitorId = () => {
  let visitorId = localStorage.getItem("kns_visitor_id");

  if (!visitorId) {
    visitorId = crypto.randomUUID();
    localStorage.setItem("kns_visitor_id", visitorId);
  }

  return visitorId;
};

// Collect system and network information
export const getSystemInfo = () => {
  const ua = navigator.userAgent;

  let device = "Desktop";

  if (/tablet|ipad/i.test(ua)) {
    device = "Tablet";
  } else if (/mobile|android|iphone/i.test(ua)) {
    device = "Mobile";
  }

  let browser = "Unknown";

  if (ua.includes("Edg/")) browser = "Edge";
  else if (ua.includes("Chrome/")) browser = "Chrome";
  else if (ua.includes("Firefox/")) browser = "Firefox";
  else if (ua.includes("Safari/")) browser = "Safari";

  let operatingSystem = "Unknown";

  if (/Windows/i.test(ua)) operatingSystem = "Windows";
  else if (/Mac OS/i.test(ua)) operatingSystem = "macOS";
  else if (/Android/i.test(ua)) operatingSystem = "Android";
  else if (/iPhone|iPad/i.test(ua)) operatingSystem = "iOS";
  else if (/Linux/i.test(ua)) operatingSystem = "Linux";

  const connection =
    navigator.connection ||
    navigator.mozConnection ||
    navigator.webkitConnection;

  return {
    visitorId: getVisitorId(),
    device,
    browser,
    operatingSystem,
    screenResolution: `${screen.width}x${screen.height}`,
    networkType: connection?.effectiveType || "Unavailable",
  };
};

// Send activity to backend
export const sendVisitorActivity = async (activity) => {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...getSystemInfo(),
        ...activity,
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to save visitor activity");
    }

    return await response.json();
  } catch (error) {
    console.error("Visitor tracking error:", error.message);
  }
};
