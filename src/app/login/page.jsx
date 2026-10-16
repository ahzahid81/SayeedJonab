import LoginForm from "@/components/admin/LoginForm";

export const metadata = {
  title: "Admin Login",
  robots: {
    index: false,
    follow: false,
  },
};

export default function LoginPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-800 px-6">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(251,191,36,.15),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(20,184,166,.15),transparent_40%)]" />
      <div className="absolute inset-0 bg-black/20" />

      <div className="relative">
        <LoginForm />
      </div>
    </div>
  );
}
