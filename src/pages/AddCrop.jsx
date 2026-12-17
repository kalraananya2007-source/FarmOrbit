
import { useState } from 'react';
import './AddCrop.css';
import { API_BASE_URL, getAuthHeaders } from '../utils/api';

function AddCrop() {
  const [cropName, setCropName] = useState('');
  const [cropType, setCropType] = useState('');
  const [fieldLocation, setFieldLocation] = useState('');
  const [plantingDate, setPlantingDate] = useState('');
  const [status, setStatus] = useState('Growing');

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!cropName.trim() || !cropType.trim() ||
        !fieldLocation.trim() || !plantingDate) {
      setError('Please fill all the fields.');
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_BASE_URL}/api/crops`, {
        method: 'POST',
        headers: getAuthHeaders(true),
        body: JSON.stringify({
          name: cropName.trim(),
          type: cropType.trim(),
          location: fieldLocation.trim(),
          plantingDate,
          status
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Failed to add crop.');
      }

      alert('Crop added successfully!');

      setCropName('');
      setCropType('');
      setFieldLocation('');
      setPlantingDate('');
      setStatus('Growing');
    } catch (err) {
      setError(
        err.message === 'Failed to fetch'
          ? 'Cannot connect to the backend. Make sure the server is running.'
          : err.message
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="add-crop-page">
      <div className="add-crop">
        <div className="add-crop-header">
          <div className="add-crop-badge">
            <i className="bi bi-sprout" aria-hidden="true" />
            <span>Crop Management</span>
          </div>
          <h1>Add New Crop</h1>
          <p>Record your new crop details to track growth, location, and harvest status.</p>
        </div>

        <form onSubmit={handleSubmit} className="add-crop-form">
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="cropName">
                <i className="bi bi-flower1" aria-hidden="true" /> Crop Name
              </label>
              <input
                id="cropName"
                name="cropName"
                type="text"
                placeholder="e.g., Wheat, Rice, Tomato"
                value={cropName}
                onChange={(e) => setCropName(e.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="cropType">
                <i className="bi bi-tags" aria-hidden="true" /> Crop Type
              </label>
              <input
                id="cropType"
                name="cropType"
                type="text"
                placeholder="e.g., Grain, Vegetable, Fruit"
                value={cropType}
                onChange={(e) => setCropType(e.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="fieldLocation">
                <i className="bi bi-geo-alt" aria-hidden="true" /> Field Location
              </label>
              <input
                id="fieldLocation"
                name="fieldLocation"
                type="text"
                placeholder="e.g., North Plot, Field A"
                value={fieldLocation}
                onChange={(e) => setFieldLocation(e.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="plantingDate">
                <i className="bi bi-calendar-event" aria-hidden="true" /> Planting Date
              </label>
              <input
                id="plantingDate"
                name="plantingDate"
                type="date"
                value={plantingDate}
                onChange={(e) => setPlantingDate(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="status">
              <i className="bi bi-activity" aria-hidden="true" /> Crop Status
            </label>
            <select
              id="status"
              name="status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="Growing">Growing</option>
              <option value="Harvested">Harvested</option>
            </select>
          </div>

          {error && (
            <p className="error" role="alert">
              <i className="bi bi-exclamation-circle" aria-hidden="true" /> {error}
            </p>
          )}

          <button type="submit" disabled={loading} className="add-crop-submit">
            <i className="bi bi-plus-circle" aria-hidden="true" />
            <span>{loading ? 'Adding Crop...' : 'Add Crop to Farm'}</span>
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddCrop;
