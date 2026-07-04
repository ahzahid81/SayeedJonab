"use client";

import Button from "@/components/common/Button";

export default function DeleteProgramDialog({
  open,
  onClose,
  onConfirm,
  loading = false,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">

      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">

        <h2 className="text-xl font-bold">
          Delete Program
        </h2>

        <p className="mt-3 text-gray-600">
          Are you sure you want to delete this
          program?
        </p>

        <div className="mt-6 flex justify-end gap-3">

          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
          >
            Cancel
          </Button>

          <Button
            type="button"
            variant="danger"
            disabled={loading}
            onClick={onConfirm}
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