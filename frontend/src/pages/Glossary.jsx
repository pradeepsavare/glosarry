import React, { useState, useEffect } from 'react';
import { glossaryAPI } from '../services/api';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import Alert from '../components/Alert';
import Loading from '../components/Loading';
import EmptyState from '../components/EmptyState';
import { Search as SearchIcon, ShoppingCart, Edit2, Trash2, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../utils/helpers';
import { Card, Row, Col, Input, Button, Tag, Space } from 'antd';

const { Search } = Input;

const Glossary = () => {
  const [glossaries, setGlossaries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryQuery, setCategoryQuery] = useState('');
  const [alert, setAlert] = useState(null);
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState({ page: 1, limit: 12, total: 0 });
  const { addToCart } = useCart();
  const { isAdmin } = useAuth();

  useEffect(() => {
    fetchGlossaries();
  }, [page, searchQuery, categoryQuery]);

  const fetchGlossaries = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await glossaryAPI.getAll({
        page,
        limit: 12,
        search: searchQuery || undefined,
        category: categoryQuery || undefined,
      });
      setGlossaries(response.data?.items || []);
      setMeta(response.data?.meta || { page, limit: 12, total: 0 });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load glossaries');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    setPage(1);
  };

  const handleCategoryChange = (query) => {
    setCategoryQuery(query);
    setPage(1);
  };

  const handleAddToCart = async (item) => {
    const glossaryId = item.id || item.glossaryId;
    const result = await addToCart(glossaryId, 1);
    if (result.success) {
      setAlert({ type: 'success', message: 'Item added to cart!' });
    } else {
      setAlert({ type: 'error', message: result.message || 'Failed to add item to cart' });
    }
  };

  const handleDelete = async (glossaryId) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;

    try {
      await glossaryAPI.delete(glossaryId);
      setAlert({
        type: 'success',
        message: 'Item deleted successfully',
      });
      fetchGlossaries();
    } catch (err) {
      setAlert({
        type: 'error',
        message: err.response?.data?.message || 'Failed to delete item',
      });
    }
  };

  if (loading) {
    return <Loading />;
  }

  const totalPages = Math.max(1, Math.ceil((meta.total || 0) / (meta.limit || 12)));

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold text-gray-800">Glossary Items</h1>
            <p className="text-gray-600 mt-2">Browse glossary cards and add them to your cart quickly.</p>
          </div>
          {isAdmin() && (
            <Link to="/admin/glossary/add">
              <Button type="primary" icon={<Plus size={18} />}>
                Add Item
              </Button>
            </Link>
          )}
        </div>

        {alert && (
          <div className="mb-6">
            <Alert type={alert.type} message={alert.message} onClose={() => setAlert(null)} />
          </div>
        )}

        <div className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <Search
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search terms or definitions..."
              enterButton
              size="large"
              suffix={<SearchIcon size={18} />}
            />
            <Input
              value={categoryQuery}
              onChange={(e) => handleCategoryChange(e.target.value)}
              placeholder="Filter by category"
              size="large"
            />
            <Button size="large" onClick={() => { setSearchQuery(''); setCategoryQuery(''); setPage(1); }}>
              Reset Filters
            </Button>
          </div>
        </div>

        {error && (
          <div className="mb-6">
            <Alert type="error" message={error} onClose={() => setError(null)} />
          </div>
        )}

        {glossaries.length === 0 ? (
          <EmptyState
            type="results"
            message={searchQuery || categoryQuery ? 'No glossary items match your filters' : 'No glossary items available'}
            action={!searchQuery && !categoryQuery && isAdmin() ? { label: 'Add First Item', link: '/admin/glossary/add' } : null}
          />
        ) : (
          <Row gutter={[24, 24]}>
            {glossaries.map((item) => (
              <Col key={item.id} xs={24} sm={12} lg={8}>
                <Card
                  hoverable
                  cover={item.image ? <img alt={item.term} src={item.image} className="h-56 w-full object-cover" /> : null}
                  bodyStyle={{ padding: 20 }}
                  className="shadow-sm"
                >
                  <div className="mb-3">
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <h3 className="text-xl font-semibold text-gray-800 line-clamp-2">{item.term}</h3>
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      <Tag color="blue">{item.category || 'General'}</Tag>
                      <span className="text-xs text-gray-500">Added on {new Date(item.createdAt).toLocaleDateString()}</span>
                    </div>
                    <p className="text-gray-600 text-sm line-clamp-3">{item.definition}</p>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-blue-600">{formatCurrency(item.price || 0)}</span>
                  </div>

                  <Space direction="vertical" style={{ width: '100%' }}>
                    {isAdmin() ? (
                      <Space wrap>
                        <Link to={`/admin/glossary/${item.id}/edit`}>
                          <Button type="primary" block icon={<Edit2 size={16} />}>
                            Edit
                          </Button>
                        </Link>
                        <Button type="danger" block onClick={() => handleDelete(item.id)} icon={<Trash2 size={16} />}>
                          Delete
                        </Button>
                      </Space>
                    ) : (
                      <Button
                        type="primary"
                        block
                        icon={<ShoppingCart size={16} />}
                        onClick={() => handleAddToCart(item)}
                      >
                        Add to Cart
                      </Button>
                    )}
                  </Space>
                </Card>
              </Col>
            ))}
          </Row>
        )}

        {meta.total > meta.limit && (
          <div className="flex justify-center mt-12 gap-2">
            <Button
              type="default"
              onClick={() => setPage(Math.max(1, page - 1))}
              disabled={page === 1}
            >
              Previous
            </Button>
            <span className="px-4 py-2 text-gray-700">Page {page}</span>
            <Button
              type="default"
              onClick={() => setPage(page + 1)}
              disabled={page >= totalPages}
            >
              Next
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Glossary;
