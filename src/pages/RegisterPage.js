import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Form, Input, Button, Alert, Row, Col } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined } from '@ant-design/icons';
import { registerUser, clearError, selectAuth } from '../store/slices/authSlice';

const RegisterPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, isAuthenticated } = useSelector(selectAuth);
  const [form] = Form.useForm();

  useEffect(() => {
    if (isAuthenticated) navigate('/dashboard');
    return () => dispatch(clearError());
  }, [isAuthenticated, navigate, dispatch]);

  const onFinish = (values) => {
    dispatch(registerUser(values));
  };

  return (
    <div style={styles.page}>
      <div style={styles.card} className="fade-in">
        <div style={styles.header}>
          <div style={styles.logo}>R</div>
          <h2 style={styles.title}>Create account</h2>
          <p style={styles.sub}>Join ReactApp and start managing your data.</p>
        </div>

        {error && (
          <Alert
            message={error}
            type="error"
            showIcon
            style={{ marginBottom: 20, background: 'rgba(255,100,100,0.08)', border: '1px solid rgba(255,100,100,0.2)', borderRadius: 8 }}
          />
        )}

        <Form form={form} onFinish={onFinish} layout="vertical" size="large">
          <Row gutter={12}>
            <Col span={12}>
              <Form.Item
                name="firstName"
                label={<span style={styles.label}>First Name</span>}
                rules={[{ required: true, message: 'Required' }]}
              >
                <Input placeholder="John" style={styles.input} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="lastName"
                label={<span style={styles.label}>Last Name</span>}
                rules={[{ required: true, message: 'Required' }]}
              >
                <Input placeholder="Doe" style={styles.input} />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="email"
            label={<span style={styles.label}>Email</span>}
            rules={[
              { required: true, message: 'Email is required' },
              { type: 'email', message: 'Enter a valid email' },
            ]}
          >
            <Input
              prefix={<MailOutlined style={{ color: 'var(--text3)' }} />}
              placeholder="john@example.com"
              style={styles.input}
            />
          </Form.Item>

          <Form.Item
            name="username"
            label={<span style={styles.label}>Username</span>}
            rules={[
              { required: true, message: 'Username is required' },
              { min: 3, message: 'At least 3 characters' },
            ]}
          >
            <Input
              prefix={<UserOutlined style={{ color: 'var(--text3)' }} />}
              placeholder="johndoe"
              style={styles.input}
            />
          </Form.Item>

          <Form.Item
            name="password"
            label={<span style={styles.label}>Password</span>}
            rules={[
              { required: true, message: 'Password is required' },
              { min: 6, message: 'At least 6 characters' },
            ]}
          >
            <Input.Password
              prefix={<LockOutlined style={{ color: 'var(--text3)' }} />}
              placeholder="Min. 6 characters"
              style={styles.input}
            />
          </Form.Item>

          <Form.Item
            name="confirmPassword"
            label={<span style={styles.label}>Confirm Password</span>}
            dependencies={['password']}
            rules={[
              { required: true, message: 'Please confirm your password' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('password') === value) return Promise.resolve();
                  return Promise.reject(new Error('Passwords do not match'));
                },
              }),
            ]}
          >
            <Input.Password
              prefix={<LockOutlined style={{ color: 'var(--text3)' }} />}
              placeholder="Repeat password"
              style={styles.input}
            />
          </Form.Item>

          <Form.Item style={{ marginBottom: 16 }}>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              block
              style={styles.btn}
            >
              {loading ? 'Creating account...' : 'Create account'}
            </Button>
          </Form.Item>
        </Form>

        <p style={{ textAlign: 'center', color: 'var(--text3)', fontSize: 14, fontFamily: 'var(--font)' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'var(--accent)', fontWeight: 600 }}>
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: '100vh',
    background: 'var(--bg)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '40px 20px',
  },
  card: {
    width: '100%',
    maxWidth: 480,
    background: 'var(--card)',
    border: '1px solid var(--border)',
    borderRadius: 16,
    padding: '36px 32px',
  },
  header: { textAlign: 'center', marginBottom: 28 },
  logo: {
    width: 44, height: 44, borderRadius: 10,
    background: 'var(--accent)',
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: 'var(--mono)', fontWeight: 700, fontSize: 18, color: '#fff',
    marginBottom: 16,
  },
  title: {
    fontFamily: 'var(--font)', fontWeight: 800, fontSize: 26,
    color: 'var(--text)', marginBottom: 6, letterSpacing: '-0.02em',
  },
  sub: { fontFamily: 'var(--font)', fontSize: 14, color: 'var(--text3)' },
  label: { color: 'var(--text2)', fontFamily: 'var(--font)', fontSize: 13 },
  input: { borderRadius: 8 },
  btn: {
    background: 'var(--accent)', borderColor: 'var(--accent)',
    height: 44, borderRadius: 8, fontFamily: 'var(--font)',
    fontWeight: 600, fontSize: 15,
  },
};

export default RegisterPage;
