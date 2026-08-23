const AnalyticsModal = ({
  isOpen,
  onClose,
  analytics,
}) => {
  if (!isOpen || !analytics) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
      <div className="bg-white p-6 rounded-lg w-[500px]">
        <h2 className="text-2xl font-bold mb-4">
          Analytics
        </h2>

        <div className="space-y-3">
          <p>
            <strong>Original URL:</strong>{" "}
            {analytics.originalUrl}
          </p>

          <p>
            <strong>Short Code:</strong>{" "}
            {analytics.shortCode}
          </p>

          <p>
            <strong>Clicks:</strong>{" "}
            {analytics.clickCount}
          </p>

          <p>
            <strong>Created At:</strong>{" "}
            {new Date(
              analytics.createdAt
            ).toLocaleString()}
          </p>

          <p>
            <strong>Expires At:</strong>{" "}
            {new Date(
              analytics.expiresAt
            ).toLocaleString()}
          </p>
        </div>

        <button
          onClick={onClose}
          className="mt-6 bg-red-500 text-white px-4 py-2 rounded"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default AnalyticsModal;