"use client";

import { useEffect, useState } from "react";
import { Edit, Plus, Trash2, UserPlus } from "lucide-react";

import Button from "@/components/common/Button";
import InputField from "@/components/common/InputField";

export default function AdminsPage() {
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "admin",
    isActive: true,
  });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function fetchAdmins() {
    setLoading(true);
    try {
      const res = await fetch("/api/admins");
      const data = await res.json();
      if (data.success) {
        setAdmins(data.data);
      }
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchAdmins();
  }, []);

  function resetForm() {
    setForm({ name: "", email: "", password: "", role: "admin", isActive: true });
    setEditingId(null);
    setError("");
    setSuccess("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const method = editingId ? "PUT" : "POST";
      const url = editingId ? `/api/admins/${editingId}` : "/api/admins";
      const body = { ...form };
      if (editingId && !body.password) delete body.password;

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(editingId ? "Admin updated successfully." : "Admin added successfully.");
        resetForm();
        fetchAdmins();
      } else {
        setError(data.message);
      }
    } catch (e) {
      setError(e.message);
    }
  }

  function handleEdit(admin) {
    setEditingId(admin._id);
    setForm({
      name: admin.name,
      email: admin.email,
      password: "",
      role: admin.role,
      isActive: admin.isActive,
    });
    setError("");
    setSuccess("");
  }

  async function handleDelete(id) {
    if (!confirm("Delete this admin?")) return;
    try {
      const res = await fetch(`/api/admins/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        fetchAdmins();
      } else {
        setError(data.message);
      }
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-slate-950">Admins</h1>
          <p className="mt-1 text-slate-600">Manage admin accounts and permissions.</p>
        </div>
      </div>

      {error && <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</div>}
      {success && <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{success}</div>}

      <div className="grid gap-6 lg:grid-cols-[1fr_2fr]">
        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-black text-slate-950 flex items-center gap-2">
            <UserPlus size={20} />
            {editingId ? "Edit Admin" : "Add Admin"}
          </h2>
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <InputField
              label="Name"
              name="name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
            <InputField
              label="Email"
              name="email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
            <InputField
              label={editingId ? "Password (leave blank to keep)" : "Password"}
              name="password"
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required={!editingId}
            />
            <div>
              <label className="mb-2 block text-sm font-bold text-slate-800">Role</label>
              <select
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-800 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
              >
                <option value="admin">Admin</option>
                <option value="superadmin">Super Admin</option>
              </select>
            </div>
            <label className="flex items-center gap-3 text-sm font-medium text-slate-700">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
              />
              Active
            </label>
            <div className="flex gap-3 pt-2">
              <Button type="submit" variant="primary">
                {editingId ? "Update" : "Add"} Admin
              </Button>
              {editingId && (
                <Button type="button" variant="secondary" onClick={resetForm}>
                  Cancel
                </Button>
              )}
            </div>
          </form>
        </div>

        <div className="rounded-[28px] border border-slate-200 bg-white shadow-sm overflow-hidden">
          <div className="flex items-center justify-between p-6">
            <h2 className="text-xl font-black text-slate-950">Admin Accounts</h2>
            <Button variant="secondary" onClick={resetForm}>
              <Plus size={16} /> New
            </Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-6 py-3 text-left font-bold">Name</th>
                  <th className="px-6 py-3 text-left font-bold">Email</th>
                  <th className="px-6 py-3 text-left font-bold">Role</th>
                  <th className="px-6 py-3 text-left font-bold">Status</th>
                  <th className="px-6 py-3 text-right font-bold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {admins.map((admin) => (
                  <tr key={admin._id} className="border-t border-slate-100">
                    <td className="px-6 py-4 font-medium text-slate-900">{admin.name}</td>
                    <td className="px-6 py-4 text-slate-600">{admin.email}</td>
                    <td className="px-6 py-4 text-slate-600 capitalize">{admin.role}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${admin.isActive ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>
                        {admin.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => handleEdit(admin)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-emerald-700">
                          <Edit size={16} />
                        </button>
                        <button onClick={() => handleDelete(admin._id)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-red-600">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {admins.length === 0 && !loading && (
                  <tr>
                    <td colSpan="5" className="px-6 py-8 text-center text-slate-500">No admins found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
