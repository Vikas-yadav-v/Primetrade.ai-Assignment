// import { useEffect, useState } from 'react'
// import { api } from '../api'
// export default function Profile() {
//   const [user, setUser] = useState(null)
//   useEffect(() => {
//     const load = async () => {
//       try {
//         const res = await api.get('/users/me');
//         setUser(res.data)
//       } catch (e) {
//         console.error(e)
//       }
//     };
//     load()
//   }, [])
//   if (!user) return <div>Loading...</div>
//   return (
//     <div className="max-w-md bg-white p-6 rounded">
//       <h2 className="text-xl font-semibold">{user.name}</h2>
//       <p>{user.email}</p>
//     </div>
//   )
// }
import { useEffect, useState } from "react";
import { api } from "../api";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [open, setOpen] = useState(false); // modal state
  const [form, setForm] = useState({ name: "", email: "" });
  const [loading, setLoading] = useState(false);

  // Load profile
  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get("/users/me");
        setUser(res.data);
      } catch (e) {
        console.error(e);
      }
    };
    load();
  }, []);

  // Handle edit click
  const openModal = () => {
    setForm({
      name: user.name,
      email: user.email,
    });
    setOpen(true);
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      const res = await api.put("/users/me", form); // update API
      setUser(res.data); // update UI
      setOpen(false);
      setLoading(false);
    } catch (e) {
      console.error(e);
      setLoading(false);
    }
  };

  if (!user) return <div>Loading...</div>;

  return (
    <>
      <div className="max-w-md bg-white shadow p-6 rounded relative">
        <h2 className="text-xl font-semibold">{user.name}</h2>
        <p className="text-gray-600">{user.email}</p>

        <button
          onClick={openModal}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded"
        >
          Edit Profile
        </button>
      </div>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-white w-full max-w-md p-6 rounded shadow-lg">
            <h3 className="text-lg font-semibold mb-4">Edit Profile</h3>

            <div className="space-y-3">
              <div>
                <label className="block text-sm mb-1">Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  className="w-full border p-2 rounded"
                />
              </div>

              <div>
                <label className="block text-sm mb-1">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  className="w-full border p-2 rounded"
                />
              </div>
            </div>

            <div className="mt-5 flex gap-3">
              <button
                className="px-4 py-2 bg-gray-300 rounded"
                onClick={() => setOpen(false)}
              >
                Cancel
              </button>

              <button
                className="px-4 py-2 bg-blue-600 text-white rounded"
                onClick={handleSave}
                disabled={loading}
              >
                {loading ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
