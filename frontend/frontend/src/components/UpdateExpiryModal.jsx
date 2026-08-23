import { useState } from "react";

const UpdateExpiryModal = ({
  isOpen,
  onClose,
  onUpdate,
}) => {
  const [hours, setHours] = useState(6);

  if (!isOpen) return null;

  const handleSubmit = () => {
    onUpdate(Number(hours));
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
      <div className="bg-white p-6 rounded-lg w-[400px]">
        <h2 className="text-2xl font-bold mb-4">
          Update Expiry
        </h2>

        <input
          type="number"
          min="1"
          max="24"
          value={hours}
          onChange={(e) =>
            setHours(e.target.value)
          }
          className="border p-3 w-full rounded"
        />

        <div className="flex gap-3 mt-6">
          <button
            onClick={handleSubmit}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Update
          </button>

          <button
            onClick={onClose}
            className="bg-gray-500 text-white px-4 py-2 rounded"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default UpdateExpiryModal;