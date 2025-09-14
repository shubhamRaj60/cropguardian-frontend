import React, { useState, useRef } from 'react';
import { FiUpload, FiImage, FiX, FiCamera, FiCheck, FiAlertCircle } from 'react-icons/fi';
import toast from 'react-hot-toast';

function ImageUpload({ onDetection, onStartAnalysis, isAnalyzing }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef(null);

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      if (file.type.startsWith('image/')) {
        if (file.size > 10 * 1024 * 1024) {
          toast.error('File size exceeds 10MB limit');
          return;
        }
        
        setSelectedImage(file);
        const reader = new FileReader();
        reader.onload = (e) => setPreview(e.target.result);
        reader.readAsDataURL(file);
        toast.success('Image selected successfully');
      } else {
        toast.error('Please select a valid image file (JPEG, PNG, WebP)');
      }
    }
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setDragOver(false);
    
    const file = event.dataTransfer.files[0];
    if (file) {
      if (file.type.startsWith('image/')) {
        if (file.size > 10 * 1024 * 1024) {
          toast.error('File size exceeds 10MB limit');
          return;
        }
        
        setSelectedImage(file);
        const reader = new FileReader();
        reader.onload = (e) => setPreview(e.target.result);
        reader.readAsDataURL(file);
        toast.success('Image uploaded successfully');
      } else {
        toast.error('Please select a valid image file');
      }
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (event) => {
    event.preventDefault();
    setDragOver(false);
  };

  const removeImage = () => {
    setSelectedImage(null);
    setPreview(null);
    setUploadProgress(0);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    toast('Image removed', { icon: '🗑️' });
  };

  const simulateProgress = () => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += 5;
      setUploadProgress(progress);
      
      if (progress >= 100) {
        clearInterval(interval);
      }
    }, 150);
  };

  const analyzeImage = () => {
    if (!selectedImage) {
      toast.error('Please select an image first');
      return;
    }

    onStartAnalysis();
    simulateProgress();
    
    // Simulate image analysis with progress
    setTimeout(() => {
      const diseases = ['Leaf Blight', 'Powdery Mildew', 'Rust', 'Anthracnose', 'Bacterial Spot', 'Healthy'];
      const randomDisease = diseases[Math.floor(Math.random() * diseases.length)];
      const confidence = randomDisease === 'Healthy' ? 0.9 : 0.6 + Math.random() * 0.4;
      
      const mockResult = {
        id: Date.now(),
        disease: randomDisease,
        confidence: confidence,
        severity: randomDisease === 'Healthy' ? 'none' : 
                 confidence > 0.8 ? 'high' : confidence > 0.6 ? 'medium' : 'low',
        timestamp: new Date().toISOString(),
        location: 'Uploaded Image',
        image: preview,
        recommendations: randomDisease === 'Healthy' ? 
          ['Plant appears healthy', 'Continue regular monitoring'] :
          ['Apply appropriate pesticide', 'Monitor plant health', 'Check surrounding plants']
      };
      
      onDetection(mockResult);
      setUploadProgress(0);
    }, 3000);
  };

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Upload Image for Analysis</h3>

      {/* Upload Area */}
      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200 ${
          dragOver 
            ? 'border-blue-400 bg-blue-50' 
            : selectedImage 
              ? 'border-green-300 bg-green-50' 
              : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        {preview ? (
          <div className="space-y-4">
            <div className="relative inline-block">
              <img
                src={preview}
                alt="Preview"
                className="max-h-64 rounded-lg shadow-md mx-auto"
              />
              <button
                onClick={removeImage}
                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors shadow-md"
                aria-label="Remove image"
              >
                <FiX className="h-4 w-4" />
              </button>
            </div>
            <div className="flex items-center justify-center text-sm text-gray-600">
              <FiCheck className="h-4 w-4 text-green-500 mr-1" />
              <span>{selectedImage.name}</span>
              <span className="ml-2 text-gray-500">({(selectedImage.size / 1024 / 1024).toFixed(2)} MB)</span>
            </div>
            
            {/* Progress Bar */}
            {isAnalyzing && (
              <div className="pt-2">
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div 
                    className="bg-blue-600 h-2.5 rounded-full transition-all duration-300" 
                    style={{ width: `${uploadProgress}%` }}
                  ></div>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Analyzing... {uploadProgress}%
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center ${
              dragOver ? 'bg-blue-100' : 'bg-gray-100'
            }`}>
              {dragOver ? (
                <FiUpload className="h-8 w-8 text-blue-500 animate-bounce" />
              ) : (
                <FiImage className="h-8 w-8 text-gray-400" />
              )}
            </div>
            <div>
              <p className="text-lg font-medium text-gray-900">Upload plant image</p>
              <p className="text-sm text-gray-500">
                Drag and drop or click to select
              </p>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
              id="file-upload"
            />
            <label
              htmlFor="file-upload"
              className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md cursor-pointer transition-colors"
            >
              <FiUpload className="h-4 w-4 mr-2" />
              Select Image
            </label>
          </div>
        )}
      </div>

      {/* Analysis Button */}
      {selectedImage && !isAnalyzing && (
        <div className="mt-6 flex justify-center">
          <button
            onClick={analyzeImage}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-lg flex items-center justify-center space-x-2 shadow-md hover:shadow-lg transition-all"
          >
            <FiCamera className="h-5 w-5" />
            <span>Analyze Image</span>
          </button>
        </div>
      )}

      {/* Supported Formats */}
      <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
        <p className="text-sm font-medium text-gray-700 flex items-center">
          <FiAlertCircle className="h-4 w-4 mr-1 text-blue-500" />
          Supported formats
        </p>
        <p className="text-sm text-gray-600 mt-1">
          JPG, PNG, WebP (Max 10MB)
        </p>
        <p className="text-xs text-gray-500 mt-2">
          For best results, use clear images of plant leaves with good lighting and minimal background clutter.
        </p>
      </div>

      {/* Tips for better results */}
      <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="text-sm font-medium text-blue-800 flex items-center">
          <FiAlertCircle className="h-4 w-4 mr-1" />
          Tips for better accuracy
        </h4>
        <ul className="text-xs text-blue-700 mt-2 list-disc pl-5 space-y-1">
          <li>Capture leaves against a neutral background</li>
          <li>Ensure good lighting without shadows</li>
          <li>Focus on affected areas of the plant</li>
          <li>Include multiple leaves if possible</li>
        </ul>
      </div>
    </div>
  );
}

export default ImageUpload;