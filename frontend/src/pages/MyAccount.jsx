import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../components/Hedar.jsx";
import Footer from "../components/Footer.jsx";

const MyAccount = () => {
  const [user, setUser] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser) {
      navigate("/login");
    } else {
      setUser(storedUser);
      setForm({
        name: storedUser.name || "",
        email: storedUser.email || "",
        phone: storedUser.phone || "",
      });
    }
  }, [navigate]);

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const handleSave = () => {
    const updatedUser = { ...user, ...form };
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setUser(updatedUser);
    setEditMode(false);
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Header data={user} logout={logout} />

        <main className="pb-24">
          {/* PAGE HEADER */}
          <div className="mb-10">
            <h1 className="text-3xl font-extrabold text-slate-900">
              My Account
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Manage your personal information & settings
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* LEFT */}
            <div className="space-y-6">
              {/* PROFILE CARD */}
              <div className="rounded-3xl bg-white p-6 shadow-lg ring-1 ring-black/5">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-cyan-400 text-xl font-bold text-white">
                    {user.name?.[0]}
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-slate-800">
                      {user.name}
                    </h2>
                    <p className="text-sm text-slate-500">{user.email}</p>
                  </div>
                </div>

                <button
                  onClick={logout}
                  className="mt-6 w-full rounded-xl bg-red-50 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-100"
                >
                  Logout
                </button>
              </div>

              {/* QUICK LINKS */}
              <div className="rounded-3xl bg-white p-6 shadow-lg ring-1 ring-black/5">
                <h3 className="mb-4 font-semibold text-slate-800">
                  Quick Access
                </h3>
                <div className="space-y-3 text-sm">
                  <AccountLink to="/orders" label="My Orders" />
                  <AccountLink to="/cart" label="My Cart" />
                  <AccountLink to="/wishlist" label="My Wishlist" />
                  <AccountLink to="/privacy-policy" label="Privacy Policy" />
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div className="lg:col-span-2 space-y-8">
              {/* PERSONAL INFO */}
              <Section title="Personal Information">
                {!editMode ? (
                  <>
                    <InfoRow label="Full Name" value={user.name} />
                    <InfoRow label="Email Address" value={user.email} />
                    <InfoRow
                      label="Phone Number"
                      value={user.phone || "Not added"}
                    />

                    <button
                      onClick={() => setEditMode(true)}
                      className="mt-6 rounded-xl bg-indigo-600 px-6 py-2.5
                                 text-sm font-semibold text-white hover:bg-indigo-700"
                    >
                      Edit Profile
                    </button>
                  </>
                ) : (
                  <div className="space-y-5">
                    <InputField
                      label="Full Name"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                    />

                    <InputField
                      label="Email Address"
                      value={form.email}
                      disabled
                    />

                    <InputField
                      label="Phone Number"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                    />

                    <div className="flex gap-3 pt-4">
                      <button
                        onClick={() => {
                          setEditMode(false);
                          setForm({
                            name: user.name,
                            email: user.email,
                            phone: user.phone || "",
                          });
                        }}
                        className="w-full rounded-xl bg-slate-100 py-2.5
                                   text-sm font-semibold text-slate-700 hover:bg-slate-200"
                      >
                        Cancel
                      </button>

                      <button
                        onClick={handleSave}
                        className="w-full rounded-xl bg-indigo-600 py-2.5
                                   text-sm font-semibold text-white hover:bg-indigo-700"
                      >
                        Save Changes
                      </button>
                    </div>
                  </div>
                )}
              </Section>

              {/* ADDRESS */}
              <Section title="Address">
                <p className="text-sm text-slate-600">
                  {user.address || "No address saved"}
                </p>

                <button className="mt-4 rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-slate-800">
                  Manage Address
                </button>
              </Section>

              {/* SECURITY */}
              <Section title="Security">
                <button className="rounded-xl bg-slate-100 px-6 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-200">
                  Change Password
                </button>
              </Section>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
};

/* ---------------- REUSABLE COMPONENTS ---------------- */

const Section = ({ title, children }) => (
  <div className="rounded-3xl bg-white p-6 shadow-lg ring-1 ring-black/5">
    <h3 className="mb-4 text-lg font-semibold text-slate-800">{title}</h3>
    {children}
  </div>
);

const InfoRow = ({ label, value }) => (
  <div className="flex items-center justify-between border-b py-3 text-sm last:border-none">
    <span className="text-slate-500">{label}</span>
    <span className="font-semibold text-slate-800">{value}</span>
  </div>
);

const InputField = ({ label, ...props }) => (
  <div>
    <label className="mb-1 block text-sm font-medium text-slate-600">
      {label}
    </label>
    <input
      {...props}
      className="w-full rounded-xl border border-slate-200 px-4 py-2.5
                 text-sm text-slate-800 outline-none
                 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20
                 disabled:bg-slate-100"
    />
  </div>
);

const AccountLink = ({ to, label }) => (
  <Link
    to={to}
    className="block rounded-xl px-4 py-2.5 font-medium text-slate-700
               hover:bg-indigo-50 hover:text-indigo-600"
  >
    {label}
  </Link>
);

export default MyAccount;
