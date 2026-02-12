import React, { useState, useEffect } from 'react';
import { FiAlertTriangle, FiInfo, FiUpload, FiX, FiCheckCircle } from 'react-icons/fi';
import './styles.css';

const ComplaintSubmission = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    location: '',
    priority: 'medium',
    images: []
  });
  const [duplicateWarning, setDuplicateWarning] = useState(null);
  const [dailyCount, setDailyCount] = useState(2);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [issueId, setIssueId] = useState('');
  // const [locationCoords, setLocationCoords] = useState({ lat: null, lng: null });

  const categories = [
    { value: 'roads', label: 'Roads & Transportation', keywords: ['pothole', 'road', 'traffic', 'signal'] },
    { value: 'water', label: 'Water Supply', keywords: ['water', 'supply', 'leak', 'drainage'] },
    { value: 'garbage', label: 'Waste Management', keywords: ['garbage', 'waste', 'cleaning', 'dump'] },
    { value: 'electricity', label: 'Electricity', keywords: ['power', 'electricity', 'streetlight', 'outage'] },
    { value: 'healthcare', label: 'Healthcare', keywords: ['hospital', 'health', 'medical', 'clinic'] },
    { value: 'education', label: 'Education', keywords: ['school', 'education', 'teacher', 'building'] },
    { value: 'other', label: 'Other Issues', keywords: [] }
  ];

  const DAILY_LIMIT = 5;

  useEffect(() => {
    // Auto-detect location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        // setLocationCoords({
        //   lat: position.coords.latitude,
        //   lng: position.coords.longitude
        // });
        // Reverse geocoding would happen here in real app
        setFormData(prev => ({ ...prev, location: `${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}` }));
      });
    }
  }, []);

  useEffect(() => {
    // Check for duplicate complaints based on title/description
    if (formData.title.length > 10 || formData.description.length > 20) {
      const checkDuplicate = setTimeout(() => {
        const duplicateKeywords = ['pothole', 'water leak', 'garbage dump'];
        const content = (formData.title + ' ' + formData.description).toLowerCase();
        
        const hasDuplicate = duplicateKeywords.some(keyword => content.includes(keyword));
        if (hasDuplicate) {
          setDuplicateWarning({
            message: 'Similar complaint found in your area',
            existingId: 'CC' + Math.random().toString(36).substr(2, 6).toUpperCase(),
            option: 'Would you like to upvote the existing complaint instead?'
          });
        } else {
          setDuplicateWarning(null);
        }
      }, 500);

      return () => clearTimeout(checkDuplicate);
    }
  }, [formData.title, formData.description]);

  useEffect(() => {
    // Auto-categorize based on description
    if (formData.description.length > 10) {
      const description = formData.description.toLowerCase();
      for (const category of categories) {
        if (category.keywords.some(keyword => description.includes(keyword))) {
          setFormData(prev => ({ ...prev, category: category.value }));
          break;
        }
      }
    }
  }, [formData.description, categories]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    if (formData.images.length + files.length > 3) {
      alert('Maximum 3 images allowed');
      return;
    }
    setFormData({ ...formData, images: [...formData.images, ...files] });
  };

  const removeImage = (index) => {
    const newImages = formData.images.filter((_, i) => i !== index);
    setFormData({ ...formData, images: newImages });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (dailyCount >= DAILY_LIMIT) {
      alert('Daily complaint limit reached. Please try again tomorrow.');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate submission
    setTimeout(() => {
      const newIssueId = 'CC' + Date.now().toString(36).toUpperCase();
      setIssueId(newIssueId);
      setShowSuccessModal(true);
      setDailyCount(prev => prev + 1);
      setIsSubmitting(false);
      
      // Reset form
      setFormData({
        title: '',
        description: '',
        category: '',
        location: '',
        priority: 'medium',
        images: []
      });
      setDuplicateWarning(null);
    }, 2000);
  };

  const closeSuccessModal = () => {
    setShowSuccessModal(false);
  };

  return (
    <div className="container">
      <div className="card fade-in">
        <div className="header">
          <h1>Submit Complaint</h1>
          <p>Report civic issues in your area</p>
        </div>

        {/* Daily Limit Alert */}
        <div className="alert alert-info">
          <FiInfo style={{marginRight: '8px'}} />
          <strong>Daily Usage:</strong> {dailyCount}/{DAILY_LIMIT} complaints submitted today
        </div>

        {/* Duplicate Warning */}
        {duplicateWarning && (
          <div className="alert alert-warning slide-in">
            <h4><FiAlertTriangle style={{marginRight: '8px'}} />{duplicateWarning.message}</h4>
            <p>Existing Issue ID: <strong>{duplicateWarning.existingId}</strong></p>
            <p>{duplicateWarning.option}</p>
            <div className="flex gap-10 mt-20">
              <button className="btn btn-secondary">Upvote Existing</button>
              <button className="btn btn-primary" onClick={() => setDuplicateWarning(null)}>
                Submit New Complaint
              </button>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Issue Title *</label>
            <input
              type="text"
              name="title"
              className="form-control"
              placeholder="Brief title of the issue"
              value={formData.title}
              onChange={handleInputChange}
              required
              maxLength="100"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Description *</label>
            <textarea
              name="description"
              className="form-control textarea"
              placeholder="Detailed description of the issue..."
              value={formData.description}
              onChange={handleInputChange}
              required
              maxLength="500"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Category *</label>
            <select
              name="category"
              className="form-control form-select"
              value={formData.category}
              onChange={handleInputChange}
              required
            >
              <option value="">Select category</option>
              {categories.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Location *</label>
            <input
              type="text"
              name="location"
              className="form-control"
              placeholder="Auto-detected or enter manually"
              value={formData.location}
              onChange={handleInputChange}
              required
            />
            <small style={{color: '#6b7280', fontSize: '0.85rem'}}>
              GPS coordinates will be automatically tagged
            </small>
          </div>

          <div className="form-group">
            <label className="form-label">Priority Level</label>
            <select
              name="priority"
              className="form-control form-select"
              value={formData.priority}
              onChange={handleInputChange}
            >
              <option value="low">Low - Can wait for routine maintenance</option>
              <option value="medium">Medium - Should be addressed soon</option>
              <option value="high">High - Urgent, affects safety/health</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Upload Images (Max 3)</label>
            <div className="file-upload">
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleFileUpload}
                id="imageUpload"
              />
              <label htmlFor="imageUpload">
                <div><FiUpload style={{marginRight: '8px'}} />Click to upload photos</div>
                <small>PNG, JPG up to 5MB each</small>
              </label>
            </div>
            
            {formData.images.length > 0 && (
              <div className="flex gap-10 mt-20">
                {formData.images.map((file, index) => (
                  <div key={index} style={{position: 'relative', padding: '10px', background: '#f5f5f5', borderRadius: '8px'}}>
                    <span>{file.name}</span>
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      style={{marginLeft: '10px', color: '#dc2626', border: 'none', background: 'none', cursor: 'pointer'}}
                    >
                      <FiX />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex gap-15">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting || dailyCount >= DAILY_LIMIT}
            >
              {isSubmitting ? 'Submitting...' : 'Submit Complaint'}
            </button>
            <button type="button" className="btn btn-secondary">
              Save as Draft
            </button>
          </div>
        </form>

        {/* AI Spam Filter Notice */}
        <div className="text-center mt-20">
          <small style={{color: '#6b7280'}}>
            All submissions are reviewed by AI for spam detection and auto-categorization
          </small>
        </div>
      </div>

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="modal-overlay">
          <div className="modal fade-in">
            <div className="text-center">
              <h2><FiCheckCircle style={{marginRight: '8px', color: '#059669'}} />Complaint Submitted Successfully!</h2>
              <div className="stat-card mt-20">
                <div className="stat-number">{issueId}</div>
                <div className="stat-label">Your Issue ID</div>
              </div>
              <p className="mt-20">
                Your complaint has been registered and assigned a unique ID. 
                You will receive updates via SMS/notifications.
              </p>
              <div className="flex gap-15 flex-center mt-20">
                <button className="btn btn-primary" onClick={closeSuccessModal}>
                  Track Status
                </button>
                <button className="btn btn-secondary" onClick={closeSuccessModal}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ComplaintSubmission;
