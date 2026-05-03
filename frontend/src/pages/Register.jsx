import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { Card, Form, Input, Button, Typography, Alert, Select } from 'antd';
import { Mail, Lock, User } from 'lucide-react';

const { Title, Text } = Typography;

const Register = () => {
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState(null);
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const { login } = useAuth();

  const onFinish = async (values) => {
    setLoading(true);
    try {
      const response = await authAPI.register({
        name: values.name,
        email: values.email,
        password: values.password,
        role: values.role,
      });

      if (response.data) {
        login(response.data.user, response.data.token || response.data.access_token);
        setAlert({
          type: 'success',
          message: 'Registration successful! Redirecting...',
        });
        setTimeout(() => {
          navigate('/');
        }, 1200);
      }
    } catch (error) {
      setAlert({
        type: 'error',
        message: error.response?.data?.detail || error.response?.data?.message || 'Registration failed. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4 py-8">
      <Card className="w-full max-w-md shadow-xl" bordered={false}>
        <div className="text-center mb-6">
          <Title level={2}>Create Account</Title>
          <Text type="secondary">Join our glossary community</Text>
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

        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={{ name: '', email: '', password: '', confirmPassword: '', role: 'USER' }}
        >
          <Form.Item
            name="name"
            label="Full Name"
            rules={[{ required: true, message: 'Name is required' }]}
          >
            <Input size="large" prefix={<User className="text-gray-400" />} placeholder="Enter your full name" />
          </Form.Item>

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
            rules={[
              { required: true, message: 'Password is required' },
              { min: 6, message: 'Password must be at least 6 characters' },
            ]}
          >
            <Input.Password size="large" prefix={<Lock className="text-gray-400" />} placeholder="Enter your password" />
          </Form.Item>

          <Form.Item
            name="role"
            label="Account Type"
            rules={[{ required: true, message: 'Please select an account type' }]}
          >
            <Select
              size="large"
              options={[
                { value: 'USER', label: 'Customer' },
                { value: 'ADMIN', label: 'Admin' },
              ]}
            />
          </Form.Item>

          <Form.Item
            name="confirmPassword"
            label="Confirm Password"
            dependencies={['password']}
            rules={[
              { required: true, message: 'Please confirm your password' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('password') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('Passwords do not match'));
                },
              }),
            ]}
          >
            <Input.Password size="large" prefix={<Lock className="text-gray-400" />} placeholder="Confirm your password" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block size="large" loading={loading}>
              {loading ? 'Creating Account...' : 'Register'}
            </Button>
          </Form.Item>
        </Form>

        <div className="text-center mt-4">
          <Text type="secondary">
            Already have an account?{' '}
            <Link to="/login" className="text-blue-600">
              Login here
            </Link>
          </Text>
        </div>
      </Card>
    </div>
  );
};

export default Register;