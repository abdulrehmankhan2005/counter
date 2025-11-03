import React from "react";

const ConfirmationPage = ({ onConfirm, onCancel }) => {
  return (
    <div className="absolute top-0 left-0 w-full h-screen bg-transparent flex items-center justify-center z-10">
      {/* Full-width and height transparent background container */}
      <div className="w-full h-screen bg-transparent flex items-center justify-center">
        {/* Confirmation Box */}
        <div className="bg-trasparent p-6 rounded-lg shadow-lg text-center max-w-lg">
          <h2 className="text-xl mb-4">Restart Counter?</h2>
          <div className="flex flex-col space-x-4 justify-center">
            <button
              onClick={onConfirm}
              className="bg-transparent  text-white p-2 rounded-md hover:border border-gray-400
              "
            >
              Yes
            </button>
            <button
              onClick={onCancel}
              className="bg-transparent  text-white p-2 rounded-md hover:border border-gray-400"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationPage;
