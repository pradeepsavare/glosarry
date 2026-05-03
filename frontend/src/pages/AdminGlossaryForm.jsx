import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { glossaryAPI } from '../services/api';
import Alert from '../components/Alert';
import Loading from '../components/Loading';
import { ArrowLeft } from 'lucide-react';

const AdminGlossaryForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [formData, setFormData] = useState({
    term: '',
    definition: '',
    image: '',
    category: '',
    price: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(isEditing);
  const [submitting, setSubmitting] = useState(false);
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    if (isEditing) {
      fetchGlossary();
    }
  }, [isEditing, id]);

  const fetchGlossary = async () => {
    try {
      const response = await glossaryAPI.getById(id);
      setFormData(response.data);
    } catch (err) {
      setAlert({
        type: 'error',
        message: 'Failed to load glossary item',
      });
    } finally {
      setLoading(false);
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.term.trim()) newErrors.term = 'Term is required';
    if (!formData.definition.trim()) newErrors.definition = 'Definition is required';
    if (!formData.image.trim()) newErrors.image = 'Image URL is required';
    if (!formData.category.trim()) newErrors.category = 'Category is required';
    if (!formData.price || parseFloat(formData.price) < 0)
      newErrors.price = 'Valid price is required';

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      setFormData((prev) => ({
        ...prev,
        image: dataUrl,
      }));
      if (errors.image) {
        setErrors((prev) => ({
          ...prev,
          image: '',
        }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        ...formData,
        price: Number(formData.price || 0),
      };

      if (isEditing) {
        await glossaryAPI.update(id, payload);
        setAlert({
          type: 'success',
          message: 'Glossary item updated successfully',
        });
      } else {
        await glossaryAPI.create(payload);
        setAlert({
          type: 'success',
          message: 'Glossary item created successfully',
        });
      }

      setTimeout(() => {
        navigate('/glossary');
      }, 1500);
    } catch (error) {
      setAlert({
        type: 'error',
        message: error.response?.data?.message || 'Failed to save glossary item',
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-8 font-medium"
        >
          <ArrowLeft size={20} /> Back
        </button>

        <h1 className="text-4xl font-bold mb-8 text-gray-800">
          {isEditing ? 'Edit Glossary Item' : 'Create Glossary Item'}
        </h1>

        {alert && (
          <div className="mb-6">
            <Alert
              type={alert.type}
              message={alert.message}
              onClose={() => setAlert(null)}
            />
          </div>
        )}

        <form onSubmit={handleSubmit} className="card p-8 space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Term *
            </label>
            <input
              type="text"
              name="term"
              value={formData.term}
              onChange={handleChange}
              placeholder="Enter glossary term"
              className={`input-field ${errors.term ? 'border-red-500' : ''}`}
            />
            {errors.term && <p className="text-red-500 text-sm mt-1">{errors.term}</p>}
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category *
            </label>
            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="e.g., Science, History, Literature"
              className={`input-field ${errors.category ? 'border-red-500' : ''}`}
            />
            {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Product Image *
            </label>
            <input
              type="file"
              accept="image/*"
              name="image"
              onChange={handleImageChange}
              className={`input-field ${errors.image ? 'border-red-500' : ''}`}
            />
            {errors.image && <p className="text-red-500 text-sm mt-1">{errors.image}</p>}
            {formData.image && (
              <div className="mt-4 overflow-hidden rounded-lg border border-gray-200">
                <img src={formData.image} alt="Preview" className="h-48 w-full object-cover" />
              </div>
            )}
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Price (USD) *
            </label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="0.00"
              step="0.01"
              min="0"
              className={`input-field ${errors.price ? 'border-red-500' : ''}`}
            />
            {errors.price && <p className="text-red-500 text-sm mt-1">{errors.price}</p>}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Definition *
            </label>
            <textarea
              name="definition"
              value={formData.definition}
              onChange={handleChange}
              placeholder="Enter the glossary definition"
              rows="4"
              className={`input-field ${errors.definition ? 'border-red-500' : ''}`}
            />
            {errors.definition && <p className="text-red-500 text-sm mt-1">{errors.definition}</p>}
          </div>

          {/* Buttons */}
          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {submitting ? 'Saving...' : isEditing ? 'Update Item' : 'Create Item'}
            </button>
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="flex-1 bg-gray-300 text-gray-800 py-3 rounded-lg font-bold hover:bg-gray-400 transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminGlossaryForm;
