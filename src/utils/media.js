export function getYouTubeId(url = "") {
  if (!url) return "";

  const patterns = [
    /(?:youtube\.com\/watch\?v=)([\w-]{11})/,
    /(?:youtube\.com\/embed\/)([\w-]{11})/,
    /(?:youtu\.be\/)([\w-]{11})/,
    /(?:youtube\.com\/shorts\/)([\w-]{11})/,
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);

    if (match) return match[1];
  }

  return "";
}

export function getYouTubeEmbedUrl(url = "") {
  const id = getYouTubeId(url);

  return id ? `https://www.youtube.com/embed/${id}` : "";
}

export function formatDate(date, locale = "en-US") {
  if (!date) return "";

  try {
    return new Date(date).toLocaleDateString(locale, {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return new Date(date).toLocaleDateString();
  }
}

export function getLocaleTag(language) {
  return language === "bn"
    ? "bn-BD"
    : language === "ar"
    ? "ar-SA"
    : "en-US";
}
