export async function saveBasicInformation(data) {
  try {
    const response = await fetch("/api/biography", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    return result;
  } catch (error) {
    console.error(error);

    return {
      success: false,
      message: "Network Error",
    };
  }
}

export async function getBasicInformation() {
  try {
    const response = await fetch("/api/biography", {
      cache: "no-store",
    });

    return await response.json();
  } catch (error) {
    console.error(error);

    return {
      success: false,
      data: null,
    };
  }
}