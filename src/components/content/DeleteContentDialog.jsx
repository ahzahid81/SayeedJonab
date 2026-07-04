"use client";

import Button from "@/components/common/Button";

export default function DeleteContentDialog({
  open,
  onClose,
  onConfirm,
  loading = false,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">

        <h2 className="text-xl font-bold">
          Delete Content
        </h2>

        <p className="mt-3 text-gray-600">
          Are you sure you want to delete this
          content?
        </p>

        <div className="mt-6 flex justify-end gap-3">

          <Button
            variant="secondary"
            onClick={onClose}
          >
            Cancel
          </Button>

          <Button
            variant="danger"
            onClick={onConfirm}
            disabled={loading}
          >
            {loading
              ? "Deleting..."
              : "Delete"}
          </Button>

        </div>

      </div>

    </div>
  );
}