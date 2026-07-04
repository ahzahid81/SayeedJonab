import Link from "next/link";
import {
  BookOpen,
  CalendarDays,
  FileText,
  Settings,
  UserRound,
} from "lucide-react";

import connectDB from "@/lib/mongodb";
import Content from "@/models/Content";
import Profile from "@/models/Profile";
import Program from "@/models/Program";
import WebsiteSettings from "@/models/WebsiteSettings";

async function getDashboardStats() {
  try {
    await connectDB();

    const [
      profileCount,
      contentCount,
      publishedContent,
      programCount,
      upcomingPrograms,
      settingsCount,
    ] = await Promise.all([
      Profile.countDocuments(),
      Content.countDocuments(),
      Content.countDocuments({
        status: "published",
      }),
      Program.countDocuments(),
      Program.countDocuments({
        status: "published",
        programDate: {
          $gte: new Date(),
        },
      }),
      WebsiteSettings.countDocuments(),
    ]);

    return {
      profileCount,
      contentCount,
      publishedContent,
      programCount,
      upcomingPrograms,
      settingsCount,
    };
  } catch (error) {
    console.error("Dashboard Stats Error:", error);

    return {
      profileCount: 0,
      contentCount: 0,
      publishedContent: 0,
      programCount: 0,
      upcomingPrograms: 0,
      settingsCount: 0,
    };
  }
}

export default async function AdminDashboard() {
  const stats = await getDashboardStats();

  const cards = [
    {
      title: "Profile",
      value: stats.profileCount,
      description: "Scholar profile records",
      href: "/admin/profile",
      icon: UserRound,
      tone: "bg-emerald-800",
    },
    {
      title: "Content",
      value: stats.contentCount,
      description: `${stats.publishedContent} published`,
      href: "/admin/content",
      icon: BookOpen,
      tone: "bg-teal-700",
    },
    {
      title: "Programs",
      value: stats.programCount,
      description: `${stats.upcomingPrograms} upcoming`,
      href: "/admin/programs",
      icon: CalendarDays,
      tone: "bg-slate-800",
    },
    {
      title: "Settings",
      value: stats.settingsCount,
      description: "Website configuration",
      href: "/admin/settings",
      icon: Settings,
      tone: "bg-amber-500",
    },
  ];

  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-3xl bg-emerald-950 p-8 text-white shadow-xl shadow-emerald-950/10">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-yellow-300">
            Welcome Back
          </p>
          <h2 className="mt-3 text-3xl font-black md:text-4xl">
            Manage your website from one premium admin
            panel.
          </h2>
          <p className="mt-4 leading-7 text-emerald-50/75">
            Update biography, content, programs and website
            settings here. The public website reads from the
            same CMS data.
          </p>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <Link
              key={card.title}
              href={card.href}
              className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-2xl text-white ${card.tone}`}
              >
                <Icon size={22} />
              </div>

              <div className="mt-6">
                <p className="text-sm font-semibold text-slate-500">
                  {card.title}
                </p>
                <h3 className="mt-2 text-4xl font-black text-slate-950">
                  {card.value}
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  {card.description}
                </p>
              </div>
            </Link>
          );
        })}
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-800">
            <FileText size={20} />
          </div>
          <div>
            <h3 className="font-black text-slate-950">
              CMS Flow
            </h3>
            <p className="text-sm text-slate-500">
              Save data in admin, publish it, and the website
              will show the latest published content.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
