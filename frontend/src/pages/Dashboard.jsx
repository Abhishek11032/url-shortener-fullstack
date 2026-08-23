import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import toast from "react-hot-toast";
import AnalyticsModal from "../components/AnalyticsModal";
import UpdateExpiryModal from "../components/UpdateExpiryModal";
import DeleteModal from "../components/DeleteModal";

const Dashboard = () => {
  const navigate = useNavigate();

  const [links, setLinks] = useState([]);
  const [originalUrl, setOriginalUrl] = useState("");
  const [expiryHours, setExpiryHours] = useState(6);
  const [analyticsData, setAnalyticsData] = useState(null);

  const [showAnalytics, setShowAnalytics] = useState(false);

  const [showUpdateModal, setShowUpdateModal] = useState(false);

  const [selectedLinkId, setSelectedLinkId] = useState(null);
  const [loading, setLoading] = useState(true);
  const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [deleteLinkId, setDeleteLinkId] = useState(null);

  const fetchLinks = async () => {
    try {
      setLoading(true);

      const response = await api.get("/links/my-links");

      setLinks(response.data.data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch links");
    } finally {
      setLoading(false);
    }
  };

  const createLink = async (e) => {
    e.preventDefault();

    try {
      await api.post("/links/create", {
        originalUrl,
        expiryHours: Number(expiryHours),
      });

      setOriginalUrl("");
      setExpiryHours(6);

      fetchLinks();

      toast.success("Link Created Successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create link");
    }
  };

  const deleteLink = async () => {
    try {
      await api.delete(`/links/${deleteLinkId}`);

      toast.success("Link Deleted Successfully");

      setShowDeleteModal(false);
      setDeleteLinkId(null);

      fetchLinks();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete link");
    }
  };
  const viewAnalytics = async (id) => {
    try {
      const response = await api.get(`/links/${id}/analytics`);

      setAnalyticsData(response.data.data);

      setShowAnalytics(true);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch analytics");
    }
  };

  const openUpdateModal = (id) => {
    setSelectedLinkId(id);
    setShowUpdateModal(true);
  };

  const updateExpiry = async (hours) => {
    try {
      await api.patch(`/links/${selectedLinkId}/expiry`, {
        expiryHours: hours,
      });

      toast.success("Expiry Updated Successfully");

      setShowUpdateModal(false);
      setSelectedLinkId(null);

      fetchLinks();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update expiry");
    }
  };

  const copyShortUrl = (shortCode) => {
    const shortUrl = `${BASE_URL}/${shortCode}`;

    navigator.clipboard.writeText(shortUrl);

    toast.success("Short URL Copied");
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };
  const totalLinks = links.length;

  const totalClicks = links.reduce((sum, link) => sum + link.clickCount, 0);

  const activeLinks = links.filter(
    (link) => new Date(link.expiresAt) > new Date(),
  ).length;
  const getRemainingTime = (expiresAt) => {
    const now = new Date();
    const expiry = new Date(expiresAt);

    const diff = expiry - now;

    if (diff <= 0) {
      return "Expired";
    }

    const hours = Math.floor(diff / (1000 * 60 * 60));

    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    return `${hours}h ${minutes}m`;
  };

  useEffect(() => {
    fetchLinks();
  }, []);
  if (loading) {
    return <div className="text-center mt-10">Loading...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>

        <button
          onClick={logout}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      <form
        onSubmit={createLink}
        className="bg-white p-6 rounded-lg shadow mb-8"
      >
        <h2 className="text-xl font-bold mb-4">Create Short Link</h2>

        <input
          type="text"
          placeholder="Enter Original URL"
          value={originalUrl}
          onChange={(e) => setOriginalUrl(e.target.value)}
          className="w-full border p-3 rounded mb-4"
          required
        />

        <input
          type="number"
          min="1"
          max="24"
          value={expiryHours}
          onChange={(e) => setExpiryHours(e.target.value)}
          className="w-full border p-3 rounded mb-4"
          required
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700"
        >
          Create Link
        </button>
      </form>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white shadow rounded-lg p-5">
          <h3 className="text-gray-500 text-sm">Total Links</h3>

          <p className="text-3xl font-bold mt-2">{totalLinks}</p>
        </div>

        <div className="bg-white shadow rounded-lg p-5">
          <h3 className="text-gray-500 text-sm">Total Clicks</h3>

          <p className="text-3xl font-bold mt-2">{totalClicks}</p>
        </div>

        <div className="bg-white shadow rounded-lg p-5">
          <h3 className="text-gray-500 text-sm">Active Links</h3>

          <p className="text-3xl font-bold mt-2">{activeLinks}</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mb-4">My Links</h2>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-300 bg-white shadow rounded-lg">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-3">Original URL</th>

              <th className="border p-3">Short Code</th>

              <th className="border p-3">Clicks</th>

              <th className="border p-3">Expires</th>
              <th className="border p-3">Remaining Time</th>

              <th className="border p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {links.length > 0 ? (
              links.map((link) => (
                <tr
                  key={link.id}
                  className={
                    new Date(link.expiresAt) <= new Date() ? "bg-red-50" : ""
                  }
                >
                  <td
                    className="border p-3 max-w-[250px] truncate"
                    title={link.originalUrl}
                  >
                    {link.originalUrl}
                  </td>

                  <td className="border p-3 font-semibold text-blue-600">
                    {`${BASE_URL}/${link.shortCode}`}
                  </td>

                  <td className="border p-3">{link.clickCount}</td>

                  <td
                    className={`border p-3 ${
                      new Date(link.expiresAt) <= new Date()
                        ? "text-red-600 font-semibold"
                        : ""
                    }`}
                  >
                    {new Date(link.expiresAt).toLocaleString()}
                  </td>

                  <td
                    className={`border p-3 font-semibold ${
                      new Date(link.expiresAt) <= new Date()
                        ? "text-red-600"
                        : "text-green-600"
                    }`}
                  >
                    {getRemainingTime(link.expiresAt)}
                  </td>

                  <td className="border p-3">
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => copyShortUrl(link.shortCode)}
                        className="bg-green-500 text-white px-3 py-1 rounded"
                      >
                        Copy
                      </button>

                      <button
                        onClick={() => viewAnalytics(link.id)}
                        className="bg-blue-500 text-white px-3 py-1 rounded"
                      >
                        Analytics
                      </button>

                      <button
                        onClick={() => openUpdateModal(link.id)}
                        className="bg-yellow-500 text-white px-3 py-1 rounded"
                      >
                        Update
                      </button>

                      <button
                        onClick={() => {
                          setDeleteLinkId(link.id);
                          setShowDeleteModal(true);
                        }}
                        className="bg-red-500 text-white px-3 py-1 rounded"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center p-4">
                  No links found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <AnalyticsModal
        isOpen={showAnalytics}
        onClose={() => setShowAnalytics(false)}
        analytics={analyticsData}
      />

      <UpdateExpiryModal
        isOpen={showUpdateModal}
        onClose={() => {
          setShowUpdateModal(false);
          setSelectedLinkId(null);
        }}
        onUpdate={updateExpiry}
      />
      <DeleteModal
        isOpen={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false);
          setDeleteLinkId(null);
        }}
        onDelete={deleteLink}
      />
    </div>
  );
};

export default Dashboard;
