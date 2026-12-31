import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { base_url } from "../components/utils";
import {
  FiPlus,
  FiCopy,
  FiTrash2,
  FiMail,
  FiKey,
  FiRefreshCw,
  FiSearch,
} from "react-icons/fi";

axios.defaults.withCredentials = true;

const HomePAge = () => {
  const [email, setEmail] = useState("");
  const [allTokens, setAllTokens] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [search, setSearch] = useState("");
  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);


  const fetchAllTokens = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        `${base_url}/admin/auth/getToken`
      );

      if (response.data.success) {
        setAllTokens(response.data.AllTokens || []);
      } else {
        setAllTokens([]);
      }
    } catch (error) {
      toast.error("Unable to fetch tokens");
      setAllTokens([]);
    } finally {
      setLoading(false);
    }
  };

  // CREATE TOKEN
  const handelAdd = async (e) => {
    e.preventDefault();

    if (!email.trim()) {
      toast.error("Please enter email");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      toast.error("Enter a valid email");
      return;
    }

    try {
      setCreating(true);

      const response = await axios.post(
        `${base_url}/admin/auth/createToken`,
        { email: email.trim() }
      );

      if (response.data.success) {
        toast.success(response.data.message || "Token created");

        setEmail("");

        // Fetch fresh database records
        await fetchAllTokens();
      } else {
        toast.error(response.data.message || "Failed to create token");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Something went wrong"
      );
    } finally {
      setCreating(false);
    }
  };

  // COPY TOKEN
  const handleCopy = async (token) => {
    try {
      await navigator.clipboard.writeText(token);
      toast.success("Token copied successfully");
    } catch (error) {
      toast.error("Unable to copy token");
    }
  };

  // TOGGLE TOKEN STATUS
  const handleToggle = async (id, currentStatus) => {
    try {
      setUpdatingId(id);

      const response = await axios.patch(
        `${base_url}/admin/auth/updateToken/${id}`,
        {
          status: !currentStatus,
        }
      );

      if (response.data.success) {
        setAllTokens((prev) =>
          prev.map((item) =>
            item._id === id
              ? { ...item, status: !currentStatus }
              : item
          )
        );

        toast.success(
          !currentStatus
            ? "Token activated"
            : "Token deactivated"
        );
      } else {
        toast.error(response.data.message || "Status update failed");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Status update failed"
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // DELETE TOKEN
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this token?"
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(id);

      const response = await axios.delete(
        `${base_url}/admin/auth/deleteToken/${id}`
      );

      if (response.data.success) {
        setAllTokens((prev) =>
          prev.filter((item) => item._id !== id)
        );

        toast.success(response.data.message || "Token deleted");
      } else {
        toast.error(response.data.message || "Delete failed");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Unable to delete token"
      );
    } finally {
      setDeletingId(null);
    }
  };

  useEffect(() => {
    fetchAllTokens();
  }, []);

  // SEARCH
  const filteredTokens = allTokens.filter(
    (item) =>
      item.email?.toLowerCase().includes(search.toLowerCase()) ||
      item.token?.toLowerCase().includes(search.toLowerCase())
  );

  const activeTokens = allTokens.filter(
    (item) => item.status
  ).length;

  return (
    <div className="min-h-full space-y-7">

      {/* PAGE HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Token Management
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Create, manage and control your access tokens.
          </p>
        </div>

        <button
          onClick={fetchAllTokens}
          disabled={loading}
          className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm hover:bg-slate-50 disabled:opacity-50"
        >
          <FiRefreshCw
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {/* STATISTICS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">
              Total Tokens
            </p>

            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <FiKey size={21} />
            </div>
          </div>

          <h2 className="mt-3 text-3xl font-bold text-slate-800">
            {allTokens.length}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">
              Active Tokens
            </p>

            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <FiKey size={21} />
            </div>
          </div>

          <h2 className="mt-3 text-3xl font-bold text-emerald-600">
            {activeTokens}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">
              Inactive Tokens
            </p>

            <div className="rounded-xl bg-red-50 p-3 text-red-500">
              <FiKey size={21} />
            </div>
          </div>

          <h2 className="mt-3 text-3xl font-bold text-red-500">
            {allTokens.length - activeTokens}
          </h2>
        </div>
      </div>

      {/* CREATE TOKEN */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">

        <div className="mb-5">
          <h2 className="text-lg font-bold text-slate-800">
            Generate New Token
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Enter an email address to generate a new access token.
          </p>
        </div>

        <form
          onSubmit={handelAdd}
          className="flex flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <FiMail
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              size={19}
            />

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email address..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
            />
          </div>

          <button
            type="submit"
            disabled={creating}
            className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {creating ? (
              <FiRefreshCw className="animate-spin" />
            ) : (
              <FiPlus size={19} />
            )}

            {creating ? "Generating..." : "Generate Token"}
          </button>
        </form>
      </div>

      {/* TOKEN TABLE */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-5 md:p-6">

          <div>
            <h2 className="text-lg font-bold text-slate-800">
              All Tokens
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Manage all generated access tokens.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <FiSearch
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={18}
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search email or token..."
              className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">

          <table className="w-full min-w-[850px] text-left">

            <thead className="bg-slate-50">
              <tr className="text-xs font-bold uppercase tracking-wider text-slate-500">
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4">Access Token</th>
                <th className="px-6 py-4">Created At</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">

              {loading ? (
                <tr>
                  <td colSpan="5" className="py-16 text-center">
                    <FiRefreshCw
                      className="mx-auto animate-spin text-emerald-600"
                      size={25}
                    />
                    <p className="mt-3 text-sm text-slate-500">
                      Loading tokens...
                    </p>
                  </td>
                </tr>
              ) : filteredTokens.length === 0 ? (
                <tr>
                  <td
                    colSpan="5"
                    className="py-16 text-center text-sm text-slate-400"
                  >
                    No tokens found.
                  </td>
                </tr>
              ) : (
                filteredTokens.map((item) => (
                  <tr
                    key={item._id}
                    className="transition hover:bg-slate-50/70"
                  >

                    {/* EMAIL */}
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 font-bold uppercase text-emerald-700">
                          {item.email?.charAt(0)}
                        </div>

                        <span className="text-sm font-semibold text-slate-700">
                          {item.email}
                        </span>
                      </div>
                    </td>

                    {/* TOKEN */}
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2">
                        <code className="max-w-[250px] truncate rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-600">
                          {item.token}
                        </code>

                        <button
                          onClick={() => handleCopy(item.token)}
                          title="Copy token"
                          className="shrink-0 rounded-lg p-2 text-slate-500 transition hover:bg-emerald-50 hover:text-emerald-600"
                        >
                          <FiCopy size={17} />
                        </button>
                      </div>
                    </td>

                    {/* DATE */}
                    <td className="px-6 py-5">
                      <span className="text-sm text-slate-500">
                        {new Date(item.createdAt).toLocaleDateString(
                          "en-IN",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          }
                        )}
                      </span>
                    </td>

                    {/* STATUS TOGGLE */}
                    <td className="px-6 py-5">

                      <button
                        type="button"
                        disabled={updatingId === item._id}
                        onClick={() =>
                          handleToggle(item._id, item.status)
                        }
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors disabled:cursor-wait disabled:opacity-50 ${
                          item.status
                            ? "bg-emerald-500"
                            : "bg-slate-300"
                        }`}
                        title={
                          item.status
                            ? "Deactivate token"
                            : "Activate token"
                        }
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                            item.status
                              ? "translate-x-6"
                              : "translate-x-1"
                          }`}
                        />
                      </button>

                      <span
                        className={`ml-2 text-xs font-semibold ${
                          item.status
                            ? "text-emerald-600"
                            : "text-red-500"
                        }`}
                      >
                        {updatingId === item._id
                          ? "Updating..."
                          : item.status
                          ? "Active"
                          : "Inactive"}
                      </span>

                    </td>

                    {/* ACTIONS */}
                    <td className="px-6 py-5">
                      <div className="flex items-center justify-center">

                        <button
                          type="button"
                          disabled={deletingId === item._id}
                          onClick={() => handleDelete(item._id)}
                          title="Delete token"
                          className="flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-xs font-bold text-red-600 transition hover:bg-red-100 disabled:opacity-50"
                        >
                          {deletingId === item._id ? (
                            <FiRefreshCw className="animate-spin" />
                          ) : (
                            <FiTrash2 size={16} />
                          )}

                          Delete
                        </button>

                      </div>
                    </td>

                  </tr>
                ))
              )}

            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 px-6 py-4">
          <p className="text-xs text-slate-500">
            Showing {filteredTokens.length} of {allTokens.length} tokens
          </p>
        </div>

      </div>
    </div>
  );
};

export default HomePAge;
