import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Form, Input, Button, Alert } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import { loginUser, clearError, selectAuth } from "../store/slices/authSlice";

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, isAuthenticated } = useSelector(selectAuth);
  const [form] = Form.useForm();

  useEffect(() => {
    if (isAuthenticated) navigate("/dashboard");
    return () => dispatch(clearError());
  }, [isAuthenticated, navigate, dispatch]);

  const onFinish = (values) => {
    dispatch(loginUser(values));
  };

  return (
    <div style={styles.page}>
      <div style={styles.left}>
        <div style={styles.brand}>
          <div style={styles.logo}>R</div>
          <span style={styles.brandName}>ReactApp</span>
        </div>
        <h1 style={styles.tagline}>
          Build. <span style={{ color: "var(--accent)" }}>Ship.</span>
          <br />
          Iterate.
        </h1>
        <p style={styles.taglineSub}>
          A full-stack React + Redux application with auth, products, and todo
          management.
        </p>
        <div style={styles.hint}>
          <span style={styles.hintLabel}>
            Demo credentials (it's not real username/password)
          </span>
          <code style={styles.hintCode}>kminchelle / 0lelplR</code>
        </div>
      </div>

      <div style={styles.right}>
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Sign in</h2>
          <p style={styles.cardSub}>
            Welcome back. Enter your credentials below.
          </p>

          {error && (
            <Alert
              message={error}
              type="error"
              showIcon
              style={{
                marginBottom: 20,
                background: "rgba(255,100,100,0.08)",
                border: "1px solid rgba(255,100,100,0.2)",
                borderRadius: 8,
              }}
            />
          )}

          <Form form={form} onFinish={onFinish} layout="vertical" size="large">
            <Form.Item
              name="username"
              label={
                <span
                  style={{
                    color: "var(--text2)",
                    fontFamily: "var(--font)",
                    fontSize: 13,
                  }}
                >
                  Username
                </span>
              }
              rules={[{ required: true, message: "Username is required" }]}
            >
              <Input
                prefix={<UserOutlined style={{ color: "var(--text3)" }} />}
                placeholder="Enter username"
                style={styles.input}
              />
            </Form.Item>

            <Form.Item
              name="password"
              label={
                <span
                  style={{
                    color: "var(--text2)",
                    fontFamily: "var(--font)",
                    fontSize: 13,
                  }}
                >
                  Password
                </span>
              }
              rules={[{ required: true, message: "Password is required" }]}
            >
              <Input.Password
                prefix={<LockOutlined style={{ color: "var(--text3)" }} />}
                placeholder="Enter password"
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
                {loading ? "Signing in..." : "Sign in"}
              </Button>
            </Form.Item>
          </Form>

          <p
            style={{
              textAlign: "center",
              color: "var(--text3)",
              fontSize: 14,
              fontFamily: "var(--font)",
            }}
          >
            No account?{" "}
            <Link
              to="/register"
              style={{ color: "var(--accent)", fontWeight: 600 }}
            >
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: {
    display: "flex",
    minHeight: "100vh",
    background: "var(--bg)",
  },
  left: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "60px 80px",
    background: "var(--bg2)",
    borderRight: "1px solid var(--border)",
  },
  brand: { display: "flex", alignItems: "center", gap: 12, marginBottom: 48 },
  logo: {
    width: 36,
    height: 36,
    borderRadius: 8,
    background: "var(--accent)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "var(--mono)",
    fontWeight: 700,
    fontSize: 16,
    color: "#fff",
  },
  brandName: {
    fontFamily: "var(--font)",
    fontWeight: 700,
    fontSize: 18,
    color: "var(--text)",
  },
  tagline: {
    fontFamily: "var(--font)",
    fontWeight: 800,
    fontSize: 52,
    lineHeight: 1.1,
    color: "var(--text)",
    marginBottom: 20,
    letterSpacing: "-0.03em",
  },
  taglineSub: {
    fontFamily: "var(--font)",
    fontSize: 16,
    color: "var(--text2)",
    lineHeight: 1.6,
    maxWidth: 380,
    marginBottom: 40,
  },
  hint: {
    background: "var(--bg3)",
    border: "1px solid var(--border)",
    borderRadius: 10,
    padding: "12px 16px",
    display: "inline-block",
  },
  hintLabel: {
    display: "block",
    fontFamily: "var(--mono)",
    fontSize: 11,
    color: "var(--text3)",
    marginBottom: 6,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
  },
  hintCode: {
    fontFamily: "var(--mono)",
    fontSize: 14,
    color: "var(--accent3)",
  },
  right: {
    width: 480,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px 32px",
  },
  card: {
    width: "100%",
    maxWidth: 380,
    background: "var(--card)",
    border: "1px solid var(--border)",
    borderRadius: 16,
    padding: "36px 32px",
  },
  cardTitle: {
    fontFamily: "var(--font)",
    fontWeight: 800,
    fontSize: 28,
    color: "var(--text)",
    marginBottom: 8,
    letterSpacing: "-0.02em",
  },
  cardSub: {
    fontFamily: "var(--font)",
    fontSize: 14,
    color: "var(--text3)",
    marginBottom: 28,
  },
  input: {
    borderRadius: 8,
    background: "var(--bg3)",
    borderColor: "var(--border)",
    color: "var(--text)",
    boxShadow: "none",
  },
  btn: {
    background: "var(--accent)",
    borderColor: "var(--accent)",
    height: 44,
    borderRadius: 8,
    fontFamily: "var(--font)",
    fontWeight: 600,
    fontSize: 15,
    letterSpacing: "-0.01em",
  },
};

export default LoginPage;
