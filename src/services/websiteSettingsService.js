const API_URL = "/api/website-settings";

// ==============================
// GET WEBSITE SETTINGS
// ==============================

export async function getWebsiteSettings() {
  try {
    const response = await fetch(API_URL, {
      method: "GET",
      cache: "no-store",
    });

    const result = await response.json();

    return result;
  } catch (error) {
    console.error("Get Website Settings Error:", error);

    return {
      success: false,
      message: "Failed to load website settings.",
      data: null,
    };
  }
}

// ==============================
// SAVE WEBSITE SETTINGS
// ==============================

export async function saveWebsiteSettings(data) {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    return result;
  } catch (error) {
    console.error("Save Website Settings Error:", error);

    return {
      success: false,
      message: "Failed to save website settings.",
    };
  }
}

// ==============================
// UPDATE WEBSITE SETTINGS
// (Alias for consistency)
// ==============================

export async function updateWebsiteSettings(data) {
  return saveWebsiteSettings(data);
}