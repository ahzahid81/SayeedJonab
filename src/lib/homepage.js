export async function getHomepageData() {
  const [profileRes, contentRes, programRes] =
    await Promise.all([
      fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/profile`, {
        cache: "no-store",
      }),

      fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/content`, {
        cache: "no-store",
      }),

      fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/programs`, {
        cache: "no-store",
      }),
    ]);

  const profileJson = await profileRes.json();
  const contentJson = await contentRes.json();
  const programJson = await programRes.json();

  return {
    profile: profileJson?.data || null,
    contents: contentJson?.data || [],
    programs: programJson?.data || [],
  };
}