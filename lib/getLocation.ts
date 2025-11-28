export async function getLocationData() {
  try {
    const res = await fetch("https://ipapi.co/json/");
    if (!res.ok) {
      return { country: "Unknown", city: "Unknown" };
    }

    const data = await res.json();
    return {
      country: data.country_name || "Unknown",
      city: data.city || "Unknown",
    };
  } catch (error) {
    console.error("Location fetch failed:", error);
    return { country: "Unknown", city: "Unknown" };
  }
}
