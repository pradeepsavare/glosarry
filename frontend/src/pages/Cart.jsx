import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import Alert from '../components/Alert';
import Loading from '../components/Loading';
import EmptyState from '../components/EmptyState';
import { Trash2, Minus, Plus } from 'lucide-react';
import { formatCurrency } from '../utils/helpers';
import { List, Card, Button, Row, Col, Typography, Divider } from 'antd';

const { Title, Text } = Typography;

const Cart = () => {
  const { items, loading, removeFromCart, updateQuantity, total, fetchCart, clearCart } = useCart();
  const [alert, setAlert] = useState(null);
  const [processing, setProcessing] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const handleRemove = async (itemId) => {
    const success = await removeFromCart(itemId);
    if (success) {
      setAlert({
        type: 'success',
        message: 'Item removed from cart',
      });
    } else {
      setAlert({
        type: 'error',
        message: 'Failed to remove item',
      });
    }
  };

  const handleQuantityChange = async (item, nextQuantity) => {
    if (nextQuantity < 1) {
      await handleRemove(item.id);
      return;
    }

    const result = await updateQuantity(item.id, nextQuantity);
    if (!result.success) {
      setAlert({
        type: 'error',
        message: result.message || 'Failed to update quantity',
      });
    }
  };

  const handleCheckout = async () => {
    if (items.length === 0) {
      setAlert({
        type: 'warning',
        message: 'Your cart is empty',
      });
      return;
    }

    setProcessing(true);
    try {
      navigate('/checkout', {
        state: {
          cartItems: items,
          total,
        },
      });
    } catch (error) {
      setAlert({
        type: 'error',
        message: 'Failed to proceed to checkout',
      });
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <Title level={2}>Shopping Cart</Title>
          <Text type="secondary">Review your selected items before checkout.</Text>
        </div>

        {alert && (
          <div className="mb-6">
            <Alert type={alert.type} message={alert.message} onClose={() => setAlert(null)} />
          </div>
        )}

        <Row gutter={[24, 24]}>
          <Col xs={24} lg={16}>
            {items.length === 0 ? (
              <EmptyState
                type="cart"
                message="Your cart is empty"
                action={{
                  label: 'Continue Shopping',
                  link: '/glossary',
                }}
              />
            ) : (
              <List
                itemLayout="vertical"
                dataSource={items}
                renderItem={(item) => (
                  <List.Item
                    key={item.id}
                      extra={null}
                    actions={[
                      <Button danger key="remove" icon={<Trash2 size={16} />} onClick={() => handleRemove(item.id)}>
                        Remove
                      </Button>,
                    ]}
                  >
                    <List.Item.Meta
                        title={<span className="text-lg font-semibold text-gray-800">{item.term || item.title}</span>}
                        description={<Text type="secondary">{item.definition || item.description}</Text>}
                    />
                    <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <Text>Qty:</Text>
                          <Button size="small" icon={<Minus size={14} />} onClick={() => handleQuantityChange(item, item.quantity - 1)} />
                          <Text strong>{item.quantity}</Text>
                          <Button size="small" icon={<Plus size={14} />} onClick={() => handleQuantityChange(item, item.quantity + 1)} />
                        </div>
                      <div className="text-right">
                        <Text type="secondary">{formatCurrency(item.price || 0)} each</Text>
                        <div className="text-xl font-semibold text-blue-600">
                          {formatCurrency((item.price || 0) * item.quantity)}
                        </div>
                      </div>
                    </div>
                  </List.Item>
                )}
              />
            )}
          </Col>

          {items.length > 0 && (
            <Col xs={24} lg={8}>
              <Card className="shadow-sm">
                <Title level={4}>Order Summary</Title>
                <Divider />
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between">
                    <Text type="secondary">Subtotal</Text>
                    <Text strong>{formatCurrency(total)}</Text>
                  </div>
                  <div className="flex justify-between">
                    <Text type="secondary">Shipping</Text>
                    <Text strong>{formatCurrency(0)}</Text>
                  </div>
                  <div className="flex justify-between">
                    <Text type="secondary">Tax (10%)</Text>
                    <Text strong>{formatCurrency(total * 0.1)}</Text>
                  </div>
                </div>
                <Divider />
                <div className="flex justify-between items-center mb-6">
                  <Text strong>Total</Text>
                  <Text strong className="text-blue-600 text-2xl">
                    {formatCurrency(total * 1.1)}
                  </Text>
                </div>
                <Button type="primary" block size="large" loading={processing} onClick={handleCheckout}>
                  Proceed to Checkout
                </Button>
                <Button block className="mt-3" onClick={() => navigate('/glossary')}>
                  Continue Shopping
                </Button>
                <Button block type="default" danger className="mt-3" onClick={clearCart}>
                  Clear Cart
                </Button>
              </Card>
            </Col>
          )}
        </Row>
      </div>
    </div>
  );
};

export default Cart;
