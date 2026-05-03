import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { Card, Form, Input, Button, Typography, Alert, Space } from 'antd';
import { Mail, Lock } from 'lucide-react';

const { Title, Text } = Typography;

const Login = () => {
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState(null);
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const { login } = useAuth();

  const onFinish = async (values) => {
    setLoading(true);
    try {
      const response = await authAPI.login({
        email: values.email,
        password: values.password,
      });

      if (response.data) {
        login(response.data.user, response.data.token || response.data.access_token);
        setAlert({
          type: 'success',
          message: 'Login successful! Redirecting...',
        });
        setTimeout(() => {
          navigate(response.data.user.role === 'ADMIN' ? '/admin/dashboard' : '/');
        }, 1200);
      }
    } catch (error) {
      setAlert({
        type: 'error',
        message: error.response?.data?.detail || error.response?.data?.message || 'Login failed. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4 py-8">
      <Card className="w-full max-w-md shadow-xl" bordered={false}>
        <div className="text-center mb-6">
          <Title level={2}>Welcome Back</Title>
          <Text type="secondary">Login to your account</Text>
        </div>

        {alert && (
          <div className="mb-6">
            <Alert
              message={alert.message}
              type={alert.type}
              showIcon
              closable
              onClose={() => setAlert(null)}
            />
          </div>
        )}

        <Form form={form} layout="vertical" onFinish={onFinish} initialValues={{ email: '', password: '' }}>
          <Form.Item
            name="email"
            label="Email Address"
            rules={[
              { required: true, message: 'Email is required' },
              { type: 'email', message: 'Invalid email format' },
            ]}
          >
            <Input size="large" prefix={<Mail className="text-gray-400" />} placeholder="Enter your email" />
          </Form.Item>

          <Form.Item
            name="password"
            label="Password"
            rules={[{ required: true, message: 'Password is required' }]}
          >
            <Input.Password size="large" prefix={<Lock className="text-gray-400" />} placeholder="Enter your password" />
          </Form.Item>

          <Form.Item>
            <Space direction="vertical" size="small" className="w-full">
              <div className="flex items-center justify-between">
                <Space>
                  <Input type="checkbox" defaultChecked />
                  <Text>Remember me</Text>
                </Space>
                <Link to="#" className="text-blue-600">
                  Forgot password?
                </Link>
              </div>
            </Space>
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block size="large" loading={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </Button>
          </Form.Item>
        </Form>

        <div className="text-center mt-4">
          <Text type="secondary">
            Don't have an account?{' '}
            <Link to="/register" className="text-blue-600">
              Register here
            </Link>
          </Text>
        </div>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <Text type="secondary" strong>
            Demo Credentials:
          </Text>
          <div className="text-xs text-gray-600 mt-2">
            <p>Email: admin@glossary.local</p>
            <p>Password: Admin123!</p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Login;
