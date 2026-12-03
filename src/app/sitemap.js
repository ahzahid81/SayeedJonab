import connectDB from "@/lib/mongodb";
import Content from "@/models/Content";
import Program from "@/models/Program";
import { getSiteUrl } from "@/lib/site";

// Refresh this page from the database at most every 60 seconds, so
// changes made in the admin panel appear without a new deployment.
export const revalidate = 60;

const BASE_URL = getSiteUrl();

export default async function sitemap() {
  const routes = [
    "",
    "/about",
    "/content",
    "/programs",
    "/contact",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));

  try {
    await connectDB();

    const [contents, programs] = await Promise.all([
      Content.find({
        status: "published",
      })
        .select("_id updatedAt")
        .lean(),
      Program.find({
        status: "published",
      })
        .select("_id updatedAt")
        .lean(),
    ]);

    const contentRoutes = contents.map((item) => ({
      url: `${BASE_URL}/content/${item._id}`,
      lastModified: item.updatedAt,
      changeFrequency: "weekly",
      priority: 0.7,
    }));

    const programRoutes = programs.map((item) => ({
      url: `${BASE_URL}/programs/${item._id}`,
      lastModified: item.updatedAt,
      changeFrequency: "weekly",
      priority: 0.7,
    }));

    return [
      ...routes,
      ...contentRoutes,
      ...programRoutes,
    ];
  } catch (error) {
    console.error("Sitemap Error:", error);

    return routes;
  }
}
