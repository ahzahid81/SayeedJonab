import BasicInformationForm from "@/components/profile/BasicInformationForm";

export const metadata = {
  title: "Basic Information",
};

export default function BasicInformationPage() {
  return (
    <div>

      <h1 className="mb-2 text-3xl font-bold">
        Basic Information
      </h1>

      <p className="mb-8 text-gray-500">
        Manage profile image, cover image, name, short and long biography.
      </p>

      <BasicInformationForm />

    </div>
  );
}