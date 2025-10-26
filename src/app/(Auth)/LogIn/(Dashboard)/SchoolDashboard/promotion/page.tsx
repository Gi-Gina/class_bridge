import React, { useState, ChangeEvent, useEffect } from "react";

// Placeholder constants replace Firebase dependencies
const MOCK_USER_ID = 'mock-user-12345'; 
const MOCK_APP_ID = 'default-app-id';   
const STATIC_API_KEY = "sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"; // Placeholder for API Key

// --- Utility Components (for replacing alert() and confirm()) ---

/**
 * Custom Message Box component to replace standard browser alerts.
 */
interface MessageBoxProps {
  message: string;
  type: 'success' | 'error' | 'warning';
  onClose: () => void;
}

const MessageBox: React.FC<MessageBoxProps> = ({ message, type, onClose }) => {
  if (!message) return null;

  const baseClasses = "fixed bottom-5 right-5 p-4 rounded-lg shadow-xl z-50 transform transition-all duration-300 ease-out";
  let typeClasses = "";

  switch (type) {
    case 'success':
      typeClasses = "bg-green-500 text-white border-green-700";
      break;
    case 'error':
      typeClasses = "bg-red-500 text-white border-red-700";
      break;
    case 'warning':
      typeClasses = "bg-yellow-500 text-gray-800 border-yellow-700";
      break;
  }

  return (
    <div className={`${baseClasses} ${typeClasses}`}>
      <div className="flex justify-between items-center">
        <p className="font-semibold">{message}</p>
        <button onClick={onClose} className="ml-4 text-white opacity-70 hover:opacity-100 transition">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
      </div>
    </div>
  );
};

// --- Main Component ---

export default function Promotion() {
  // Original State
  const [photos, setPhotos] = useState<File[]>([]);
  
  // State for API Interaction 
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error' | 'warning'>('success');
  // Removed [auth, setAuth] and [userId, setUserId] state hooks

  const closeMessage = () => setMessage('');
  
  // Removed useEffect hook for Firebase initialization
  


  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const selectedFiles = Array.from(files);

    // Check if total exceeds 10
    if (photos.length + selectedFiles.length > 10) {
      // Replaced alert() with setMessage
      setMessage("You can only upload a maximum of 10 photos.");
      setMessageType('warning');
      return;
    }

    // Filter only image types
    const validImages = selectedFiles.filter((file) =>
      file.type.startsWith("image/")
    );

    setPhotos((prev) => [...prev, ...validImages]);
  };

  const handleRemove = (index: number) => {
    setPhotos(photos.filter((_, i) => i !== index));
    closeMessage();
  };

  /**
   * Function to handle the REST API submission.
   */
  const handleUpload = async () => {
    if (photos.length === 0 || isLoading) return;

    setIsLoading(true);
    closeMessage();
    
    // =================================================================
    // >>> API KEY AND ENDPOINT PLACEMENT <<<
    //
    // 1. Define the REST API endpoint (URL).
    const apiUrl = "https://your-backend-api.com/v1/upload-promotions"; 

    // 2. Using a static API key since dynamic token fetching (Firebase) is removed.
    const apiKey = STATIC_API_KEY;

    // =================================================================

    const formData = new FormData();

    // Append files
    photos.forEach((file, index) => {
      formData.append(`photo_${index}`, file, file.name);
    });
    
    // Append necessary metadata using mock IDs
    formData.append('userId', MOCK_USER_ID);
    formData.append('appId', MOCK_APP_ID);

    
    // --- Actual API Call Structure ---
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        // Note: FormData automatically sets the Content-Type to multipart/form-data
        body: formData, 
        headers: { 
          // Using a common static key header
          'X-API-Key': apiKey, 
        },
      });

      if (!response.ok) {
        throw new Error(`Upload failed with status: ${response.status} - ${response.statusText}`);
      }

      // const result = await response.json(); 
      
      setMessageType('success');
      // Replaced alert() with setMessage
      setMessage(`Successfully uploaded ${photos.length} photos! (API call structure complete)`);
      setPhotos([]); // Clear photos on successful upload

    } catch (error) {
      console.error("Upload Error:", error);
      setMessageType('error');
      setMessage(`Upload failed: ${error instanceof Error ? error.message : "An unknown error occurred."}`);
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <div className="max-h-screen flex justify-center items-center bg-gray-50">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full md:w-3/4 lg:w-1/2 py-10 my-60 ">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-3">
          Promotion
        </h1>
        <p className="text-center text-gray-600 mb-6">
          Upload up to 10 photos to promote your school and attract more students.
        </p>

        <div className="mb-4">
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleFileChange}
            className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none text-gray-700"
          />
          <p className="text-sm text-gray-500 mt-2 text-center">
            Selected {photos.length} / 10 photos
          </p>
        </div>

        {/* Preview grid */}
        {photos.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-6">
            {photos.map((photo, index) => (
              <div
                key={index}
                className="relative border rounded-md overflow-hidden shadow-sm group"
              >
                <img
                  src={URL.createObjectURL(photo)}
                  alt={`Promotion ${index + 1}`}
                  className="w-full h-32 object-cover"
                />
                <button
                  onClick={() => handleRemove(index)}
                  className="absolute top-1 right-1 bg-red-500 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}

       <div className="mt-8 flex justify-center">

          <button

            onClick={() => alert("Photos uploaded successfully!")}

            className="bg-blue-600 hover:bg-blue-800 text-white font-semibold py-2 px-6 rounded-md transition-all"

            disabled={photos.length === 0}

          >

            Upload Promotion

          </button>

        </div>
      </div>
       
      {/* Message Box added here */}
      <MessageBox 
        message={message} 
        type={messageType} 
        onClose={closeMessage} 
      />
    </div>
  );
}
