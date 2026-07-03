const API_URL = "/api/biography";

export async function getProfile() {
  try {
    const response = await fetch(API_URL, {
      method: "GET",
      cache: "no-store",
    });

    const result = await response.json();

    return result;
  } catch (error) {
    console.error("Get Profile Error:", error);

    return {
      success: false,
      message: "Failed to load profile.",
      data: null,
    };
  }
}

export async function saveProfile(data) {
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
    console.error("Save Profile Error:", error);

    return {
      success: false,
      message: "Failed to save profile.",
    };
  }
}

export async function updateProfile(data) {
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
    console.error("Update Profile Error:", error);

    return {
      success: false,
      message: "Failed to update profile.",
    };
  }
}