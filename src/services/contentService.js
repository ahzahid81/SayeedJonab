const API_URL = "/api/content";

// =============================
// GET ALL
// =============================

export async function getContents() {
  const response = await fetch(API_URL, {
    cache: "no-store",
  });

  return await response.json();
}

// =============================
// GET SINGLE
// =============================

export async function getContent(id) {
  const response = await fetch(
    `${API_URL}/${id}`,
    {
      cache: "no-store",
    }
  );

  return await response.json();
}

// =============================
// CREATE
// =============================

export async function createContent(data) {
  const response = await fetch(API_URL, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify(data),
  });

  return await response.json();
}

// =============================
// UPDATE
// =============================

export async function updateContent(
  id,
  data
) {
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
}

// =============================
// DELETE
// =============================

export async function deleteContent(id) {
  const response = await fetch(
    `${API_URL}/${id}`,
    {
      method: "DELETE",
    }
  );

  return await response.json();
}