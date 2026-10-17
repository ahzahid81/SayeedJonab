/**
 * Robust media helpers used by the public website.
 *
 * Supported video sources:
 *  - YouTube  (watch?v=, youtu.be, shorts, embed, live, m.youtube, raw id)
 *  - Facebook (facebook.com videos, fb.watch, fb.me)
 *  - Direct video files (.mp4, .webm, .ogg)
 */

export function getYouTubeId(url = "") {
  if (!url) return "";

  const value = String(url).trim();

  // A raw 11 character video id.
  if (/^[\w-]{11}$/.test(value)) {
    return value;
  }

  const patterns = [
    /youtu\.be\/([\w-]{11})/,
    /[?&]v=([\w-]{11})/,
    /youtube\.com\/embed\/([\w-]{11})/,
    /youtube\.com\/shorts\/([\w-]{11})/,
    /youtube\.com\/live\/([\w-]{11})/,
    /youtube\.com\/v\/([\w-]{11})/,
  ];

  for (const pattern of patterns) {
    const match = value.match(pattern);

    if (match) return match[1];
  }

  return "";
}

export function getYouTubeEmbedUrl(url = "", { autoplay = false } = {}) {
  const id = getYouTubeId(url);

  if (!id) return "";

  const params = new URLSearchParams({
    rel: "0",
    modestbranding: "1",
    playsinline: "1",
  });

  if (autoplay) {
    params.set("autoplay", "1");
  }

  return `https://www.youtube.com/embed/${id}?${params.toString()}`;
}

export function getYouTubeThumbnail(url = "") {
  const id = getYouTubeId(url);

  return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : "";
}

export function isFacebookUrl(url = "") {
  return /facebook\.com|fb\.watch|fb\.me/i.test(String(url || ""));
}

export function getFacebookVideoEmbedUrl(url = "") {
  const href = String(url || "").trim();

  if (!href || !isFacebookUrl(href)) return "";

  const params = new URLSearchParams({
    href,
    show_text: "false",
    width: "734",
  });

  return `https://www.facebook.com/plugins/video.php?${params.toString()}`;
}

/**
 * Resolve any admin provided link into a playable source.
 *
 * Returns:
 *  {
 *    provider: "youtube" | "facebook" | "file" | "link",
 *    src: string,        // iframe / <video> source ("" when not embeddable)
 *    watchUrl: string,   // original external link
 *    thumbnail: string,  // best available poster ("" when unknown)
 *    isEmbed: boolean,   // true when it can play inline on the website
 *  }
 *  or null when there is no link at all.
 */
export function getVideoSource(url = "", { autoplay = false } = {}) {
  const value = String(url || "").trim();

  if (!value) return null;

  const youtubeId = getYouTubeId(value);

  if (youtubeId) {
    return {
      provider: "youtube",
      src: getYouTubeEmbedUrl(value, { autoplay }),
      watchUrl: `https://www.youtube.com/watch?v=${youtubeId}`,
      thumbnail: getYouTubeThumbnail(value),
      isEmbed: true,
    };
  }

  const facebookSrc = getFacebookVideoEmbedUrl(value);

  if (facebookSrc) {
    return {
      provider: "facebook",
      src: facebookSrc,
      watchUrl: value,
      thumbnail: "",
      isEmbed: true,
    };
  }

  if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(value)) {
    return {
      provider: "file",
      src: value,
      watchUrl: value,
      thumbnail: "",
      isEmbed: true,
    };
  }

  return {
    provider: "link",
    src: "",
    watchUrl: value,
    thumbnail: "",
    isEmbed: false,
  };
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
