
import { useCallback, useEffect, useState } from 'react';
import './MyCrop.css';
import { API_BASE_URL, getAuthHeaders } from '../utils/api';

const API_URL = `${API_BASE_URL}/api/crops`;

function MyCrops() {
  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [pageError, setPageError] = useState('');

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('All Types');

  const [editingCrop, setEditingCrop] = useState(null);
  const [cropName, setCropName] = useState('');
  const [cropType, setCropType] = useState('');
  const [fieldLocation, setFieldLocation] = useState('');
  const [plantingDate, setPlantingDate] = useState('');
  const [status, setStatus] = useState('Growing');
  const [error, setError] = useState('');

  // Fetch crops from MongoDB through the backend
  const fetchCrops = useCallback(async function fetchCrops() {
    try {
      setLoading(true);
      setPageError('');

      const response = await fetch(API_URL, { headers: getAuthHeaders() });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Failed to fetch crops.');
      }

      setCrops(result.data || []);
    } catch (err) {
      setPageError(
        err.message === 'Failed to fetch'
          ? 'Cannot connect to the backend. Make sure it is running.'
          : err.message
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCrops();
  }, [fetchCrops]);

  function editCrop(crop) {
    setEditingCrop(crop);
    setCropName(crop.name || '');
    setCropType(crop.type || '');
    setFieldLocation(crop.location || '');

    // Convert the MongoDB date to YYYY-MM-DD
    setPlantingDate(
      crop.plantingDate ? crop.plantingDate.slice(0, 10) : ''
    );

    setStatus(crop.status || 'Growing');
    setError('');
    setPageError('');
  }

  function cancelEdit() {
    setEditingCrop(null);
    setCropName('');
    setCropType('');
    setFieldLocation('');
    setPlantingDate('');
    setStatus('Growing');
    setError('');
  }

  async function updateCrop(e) {
    e.preventDefault();
    setError('');

    if (
      !cropName.trim() ||
      !cropType.trim() ||
      !fieldLocation.trim() ||
      !plantingDate
    ) {
      setError('Please fill all the fields.');
      return;
    }

    try {
      setSaving(true);

      const response = await fetch(
        `${API_URL}/${editingCrop._id}`,
        {
          method: 'PUT',
          headers: getAuthHeaders(true),
          body: JSON.stringify({
            name: cropName.trim(),
            type: cropType.trim(),
            location: fieldLocation.trim(),
            plantingDate,
            status,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Failed to update crop.');
      }

      await fetchCrops();
      cancelEdit();
      alert('Crop updated successfully!');
    } catch (err) {
      setError(
        err.message === 'Failed to fetch'
          ? 'Cannot connect to the backend.'
          : err.message
      );
    } finally {
      setSaving(false);
    }
  }

  async function deleteCrop(cropId) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this crop?'
    );

    if (!confirmed) return;

    try {
      setPageError('');

      const response = await fetch(`${API_URL}/${cropId}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Failed to delete crop.');
      }

      setCrops((currentCrops) =>
        currentCrops.filter((crop) => crop._id !== cropId)
      );

      if (editingCrop?._id === cropId) {
        cancelEdit();
      }

      alert('Crop deleted successfully!');
    } catch (err) {
      setPageError(
        err.message === 'Failed to fetch'
          ? 'Cannot connect to the backend.'
          : err.message
      );
    }
  }

  if (loading) {
    return (
      <div className="my-crops">
        <h1>My Crops</h1>
        <p>Loading crops...</p>
      </div>
    );
  }

  // Get crop types automatically from saved crops
  const cropTypes = [
    ...new Set(crops.map((crop) => crop.type).filter(Boolean)),
  ];

  // Apply both search and type filter
  const filteredCrops = crops.filter((crop) => {
    const matchesName = (crop.name || '')
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesType =
      selectedType === 'All Types' || crop.type === selectedType;

    return matchesName && matchesType;
  });

  return (
    <div className="my-crops">
      <h1>My Crops</h1>

      <p>Total Crops: {crops.length}</p>

      {pageError && (
        <p className="error-message" role="alert">
          {pageError}
        </p>
      )}

      {pageError && (
        <button type="button" onClick={fetchCrops}>
          Retry
        </button>
      )}

      {/* Search Bar and Type Filter */}
      <div className="crop-search-row">
        <div className="crop-search">
          <label htmlFor="cropSearch">Search your crops</label>
          <input
            id="cropSearch"
            type="text"
            placeholder="Enter crop name, e.g. Wheat"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="crop-type-filter">
          <label htmlFor="cropTypeFilter">Filter by type</label>
          <select
            id="cropTypeFilter"
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
          >
            <option value="All Types">All Types</option>
            {cropTypes.map((type) => (
              <option value={type} key={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Edit Crop Form */}
      {editingCrop && (
        <div className="crop-card">
          <h2>Edit Crop</h2>

          <form onSubmit={updateCrop}>
            <label htmlFor="editCropName">Crop Name</label>
            <input
              id="editCropName"
              type="text"
              value={cropName}
              onChange={(e) => setCropName(e.target.value)}
              required
            />

            <label htmlFor="editCropType">Crop Type</label>
            <input
              id="editCropType"
              type="text"
              value={cropType}
              onChange={(e) => setCropType(e.target.value)}
              required
            />

            <label htmlFor="editFieldLocation">Field Location</label>
            <input
              id="editFieldLocation"
              type="text"
              value={fieldLocation}
              onChange={(e) => setFieldLocation(e.target.value)}
              required
            />

            <label htmlFor="editPlantingDate">Planting Date</label>
            <input
              id="editPlantingDate"
              type="date"
              value={plantingDate}
              onChange={(e) => setPlantingDate(e.target.value)}
              required
            />

            <label htmlFor="editStatus">Crop Status</label>
            <select
              id="editStatus"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="Growing">Growing</option>
              <option value="Harvested">Harvested</option>
            </select>

            {error && (
              <p className="error-message" role="alert">
                {error}
              </p>
            )}

            <button type="submit" disabled={saving}>
              {saving ? 'Updating...' : 'Update Crop'}
            </button>

            <button
              type="button"
              onClick={cancelEdit}
              disabled={saving}
            >
              Cancel
            </button>
          </form>
        </div>
      )}

      {/* Crop List */}
      {crops.length === 0 ? (
        <p className="no-crops">No crops added yet.</p>
      ) : filteredCrops.length === 0 ? (
        <p className="no-crops">
          No crops found. Try another name or type.
        </p>
      ) : (
        <div className="crop-list">
          {filteredCrops.map((crop) => {
            const isHarvested = crop.status === 'Harvested';
            return (
              <div className="crop-card" key={crop._id}>
                <div className="crop-card-header">
                  <h2>{crop.name}</h2>
                  <span
                    className={`crop-status-badge ${
                      isHarvested ? 'status-harvested' : 'status-growing'
                    }`}
                  >
                    {crop.status || 'Growing'}
                  </span>
                </div>

                <div className="crop-card-meta">
                  <p>
                    <i className="bi bi-tags" aria-hidden="true" />
                    <span>
                      <strong>Type:</strong> {crop.type}
                    </span>
                  </p>

                  <p>
                    <i className="bi bi-geo-alt" aria-hidden="true" />
                    <span>
                      <strong>Location:</strong> {crop.location}
                    </span>
                  </p>

                  <p>
                    <i className="bi bi-calendar-event" aria-hidden="true" />
                    <span>
                      <strong>Planted:</strong>{' '}
                      {crop.plantingDate
                        ? crop.plantingDate.slice(0, 10)
                        : 'Not specified'}
                    </span>
                  </p>
                </div>

                <div className="crop-card-actions">
                  <button
                    type="button"
                    onClick={() => editCrop(crop)}
                  >
                    <i className="bi bi-pencil-square" aria-hidden="true" /> Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => deleteCrop(crop._id)}
                  >
                    <i className="bi bi-trash" aria-hidden="true" /> Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default MyCrops;
