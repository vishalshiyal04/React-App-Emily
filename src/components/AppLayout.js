import React, { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Layout, Menu, Button, Avatar, Dropdown, Tag } from "antd";
import {
  DashboardOutlined,
  ShoppingOutlined,
  CheckSquareOutlined,
  LogoutOutlined,
  UserOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
} from "@ant-design/icons";
import { logout, selectUser } from "../store/slices/authSlice";

const { Sider, Content, Header } = Layout;

const navItems = [
  { key: "/dashboard", icon: <DashboardOutlined />, label: "Dashboard" },
  { key: "/products", icon: <ShoppingOutlined />, label: "Products" },
  { key: "/todos", icon: <CheckSquareOutlined />, label: "Todos CRUD" },
];

const AppLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const user = useSelector(selectUser);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  const userMenuItems = [
    {
      key: "logout",
      icon: <LogoutOutlined />,
      label: "Logout",
      danger: true,
      onClick: handleLogout,
    },
  ];

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
        trigger={null}
        width={220}
        style={{
          background: "var(--bg2)",
          borderRight: "1px solid var(--border)",
          position: "fixed",
          height: "100vh",
          left: 0,
          top: 0,
          zIndex: 100,
        }}
      >
        <div
          style={{
            padding: collapsed ? "20px 8px" : "20px 20px",
            borderBottom: "1px solid var(--border)",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              background: "var(--accent)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "var(--mono)",
              fontWeight: 700,
              fontSize: 14,
              color: "#fff",
              flexShrink: 0,
            }}
          >
            R
          </div>
          {!collapsed && (
            <span
              style={{
                fontFamily: "var(--font)",
                fontWeight: 700,
                fontSize: 16,
                color: "var(--text)",
                letterSpacing: "-0.02em",
              }}
            >
              ReactApp
            </span>
          )}
        </div>

        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={navItems.map((item) => ({
            ...item,
            onClick: () => navigate(item.key),
            style: { fontFamily: "var(--font)", fontWeight: 500 },
          }))}
          style={{ background: "var(--bg2)", border: "none", marginTop: 8 }}
        />
      </Sider>

      <Layout
        style={{ marginLeft: collapsed ? 80 : 220, transition: "margin 0.2s" }}
      >
        <Header
          style={{
            background: "var(--bg2)",
            borderBottom: "1px solid var(--border)",
            padding: "0 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "sticky",
            top: 0,
            zIndex: 99,
          }}
        >
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{ color: "var(--text2)", fontSize: 18 }}
          />

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Tag
              color="purple"
              style={{ fontFamily: "var(--mono)", fontSize: 11, margin: 0 }}
            >
              {user?.username || "user"}
            </Tag>
            <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
              <Avatar
                style={{
                  background: "var(--accent)",
                  cursor: "pointer",
                  fontFamily: "var(--mono)",
                }}
                icon={<UserOutlined />}
              />
            </Dropdown>
          </div>
        </Header>

        <Content
          style={{
            padding: "28px 24px",
            minHeight: "calc(100vh - 64px)",
            background: "var(--bg)",
          }}
        >
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default AppLayout;
