const API_URL = "/api/programs";

// ==========================
// GET ALL PROGRAMS
// ==========================

export async function getPrograms() {
  try {
    const response = await fetch(API_URL, {
      cache: "no-store",
    });

    return await response.json();
  } catch (error) {
    return {
      success: false,
      data: [],
      message: error.message,
    };
  }
}

// ==========================
// CREATE PROGRAM
// ==========================

export async function createProgram(data) {
  try {
    const response = await fetch(API_URL, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(data),
    });

    return await response.json();
  } catch (error) {
    return {
      success: false,
      message: error.message,
    };
  }
}

// ==========================
// GET SINGLE PROGRAM
// ==========================

export async function getProgram(id) {
  try {
    const response = await fetch(
      `${API_URL}/${id}`,
      {
        cache: "no-store",
      }
    );

    return await response.json();
  } catch (error) {
    return {
      success: false,
      message: error.message,
    };
  }
}

// ==========================
// UPDATE PROGRAM
// ==========================

export async function updateProgram(
  id,
  data
) {
  try {
    const response = await fetch(
      `${API_URL}/${id}`,
      {
        method: "PUT",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify(data),
      }
    );

    return await response.json();
  } catch (error) {
    return {
      success: false,
      message: error.message,
    };
  }
}

// ==========================
// DELETE PROGRAM
// ==========================

export async function deleteProgram(id) {
  try {
    const response = await fetch(
      `${API_URL}/${id}`,
      {
        method: "DELETE",
      }
    );

    return await response.json();
  } catch (error) {
    return {
      success: false,
      message: error.message,
    };
  }
}