import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Row, Col, Card, Statistic, Tag, List, Avatar } from "antd";
import {
  ShoppingOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  UserOutlined,
  RiseOutlined,
} from "@ant-design/icons";
import {
  fetchProducts,
  selectProducts,
  selectProductsTotal,
} from "../store/slices/productsSlice";
import {
  fetchTodos,
  selectTodos,
  selectTodosTotal,
} from "../store/slices/todosSlice";
import { selectUser } from "../store/slices/authSlice";

const DashboardPage = () => {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const products = useSelector(selectProducts);
  const productTotal = useSelector(selectProductsTotal);
  const todos = useSelector(selectTodos);
  const todoTotal = useSelector(selectTodosTotal);

  useEffect(() => {
    dispatch(fetchProducts({ limit: 5 }));
    dispatch(fetchTodos());
  }, [dispatch]);

  const completedTodos = todos.filter((t) => t.completed).length;
  const activeTodos = todos.filter((t) => !t.completed).length;

  const statsData = [
    {
      title: "Total Products",
      value: productTotal,
      icon: <ShoppingOutlined />,
      color: "var(--accent)",
      bg: "rgba(108,99,255,0.1)",
    },
    {
      title: "Total Todos",
      value: todoTotal,
      icon: <RiseOutlined />,
      color: "#43e97b",
      bg: "rgba(67,233,123,0.1)",
    },
    {
      title: "Completed",
      value: completedTodos,
      icon: <CheckCircleOutlined />,
      color: "#52c41a",
      bg: "rgba(82,196,26,0.1)",
    },
    {
      title: "Pending",
      value: activeTodos,
      icon: <ClockCircleOutlined />,
      color: "#faad14",
      bg: "rgba(250,173,20,0.1)",
    },
  ];

  return (
    <div className="fade-in">
      <div style={styles.greeting}>
        <Avatar
          size={48}
          icon={<UserOutlined />}
          style={{ background: "var(--accent)", marginRight: 14 }}
        />
        <div>
          <h1 style={styles.greetTitle}>
            Welcome back, {user?.firstName || user?.username || "User"} 👋
          </h1>
          <p style={styles.greetSub}>
            Here's a summary of your application data.
          </p>
        </div>
      </div>

      <Row gutter={[16, 16]} style={{ marginBottom: 28 }}>
        {statsData.map((stat) => (
          <Col xs={24} sm={12} lg={6} key={stat.title}>
            <div style={{ ...styles.statCard, borderColor: stat.bg }}>
              <div
                style={{
                  ...styles.statIcon,
                  background: stat.bg,
                  color: stat.color,
                }}
              >
                {stat.icon}
              </div>
              <div>
                <div style={styles.statLabel}>{stat.title}</div>
                <div style={{ ...styles.statValue, color: stat.color }}>
                  {stat.value}
                </div>
              </div>
            </div>
          </Col>
        ))}
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={14}>
          <div style={styles.panel}>
            <div style={styles.panelHeader}>
              <span style={styles.panelTitle}>Recent Products</span>
              <Tag
                color="purple"
                style={{ fontFamily: "var(--mono)", fontSize: 11 }}
              >
                API: dummyjson.com/products
              </Tag>
            </div>
            <List
              dataSource={products.slice(0, 5)}
              renderItem={(product) => (
                <List.Item
                  style={{ borderColor: "var(--border)", padding: "10px 0" }}
                >
                  <List.Item.Meta
                    avatar={
                      <Avatar
                        src={product.thumbnail}
                        shape="square"
                        size={40}
                        style={{ borderRadius: 6 }}
                      />
                    }
                    title={
                      <span
                        style={{
                          color: "var(--text)",
                          fontSize: 14,
                          fontFamily: "var(--font)",
                        }}
                      >
                        {product.title}
                      </span>
                    }
                    description={
                      <span
                        style={{
                          color: "var(--text3)",
                          fontSize: 12,
                          fontFamily: "var(--mono)",
                        }}
                      >
                        {product.category}
                      </span>
                    }
                  />
                  <div
                    style={{
                      color: "var(--accent3)",
                      fontFamily: "var(--mono)",
                      fontWeight: 600,
                    }}
                  >
                    ${product.price}
                  </div>
                </List.Item>
              )}
            />
          </div>
        </Col>

        <Col xs={24} lg={10}>
          <div style={styles.panel}>
            <div style={styles.panelHeader}>
              <span style={styles.panelTitle}>Todo Overview</span>
              <Tag
                color="green"
                style={{ fontFamily: "var(--mono)", fontSize: 11 }}
              >
                CRUD Ready
              </Tag>
            </div>
            <div style={styles.donutWrap}>
              <div style={styles.donutRing}>
                <div style={styles.donutInner}>
                  <div style={{ ...styles.donutNum, color: "var(--accent)" }}>
                    {todoTotal}
                  </div>
                  <div style={styles.donutSub}>total</div>
                </div>
              </div>
            </div>
            <div style={styles.legend}>
              <div style={styles.legendItem}>
                <span style={{ ...styles.legendDot, background: "#52c41a" }} />
                <span style={styles.legendLabel}>Completed</span>
                <span style={styles.legendVal}>{completedTodos}</span>
              </div>
              <div style={styles.legendItem}>
                <span style={{ ...styles.legendDot, background: "#faad14" }} />
                <span style={styles.legendLabel}>Active</span>
                <span style={styles.legendVal}>{activeTodos}</span>
              </div>
            </div>
          </div>
        </Col>
      </Row>
    </div>
  );
};

const styles = {
  greeting: {
    display: "flex",
    alignItems: "center",
    marginBottom: 28,
    background: "var(--card)",
    border: "1px solid var(--border)",
    borderRadius: 12,
    padding: "20px 24px",
  },
  greetTitle: {
    fontFamily: "var(--font)",
    fontWeight: 700,
    fontSize: 22,
    color: "var(--text)",
    marginBottom: 4,
    letterSpacing: "-0.02em",
  },
  greetSub: { fontFamily: "var(--font)", fontSize: 14, color: "var(--text3)" },
  statCard: {
    display: "flex",
    alignItems: "center",
    gap: 16,
    background: "var(--card)",
    border: "1px solid var(--border)",
    borderRadius: 12,
    padding: "18px 20px",
    transition: "border-color 0.2s",
  },
  statIcon: {
    width: 44,
    height: 44,
    borderRadius: 10,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 20,
    flexShrink: 0,
  },
  statLabel: {
    fontFamily: "var(--mono)",
    fontSize: 11,
    color: "var(--text3)",
    textTransform: "uppercase",
    letterSpacing: "0.06em",
    marginBottom: 4,
  },
  statValue: {
    fontFamily: "var(--mono)",
    fontSize: 26,
    fontWeight: 700,
    lineHeight: 1,
  },
  panel: {
    background: "var(--card)",
    border: "1px solid var(--border)",
    borderRadius: 12,
    padding: "20px 20px",
    height: "100%",
  },
  panelHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  panelTitle: {
    fontFamily: "var(--font)",
    fontWeight: 600,
    fontSize: 15,
    color: "var(--text)",
  },
  donutWrap: { display: "flex", justifyContent: "center", margin: "20px 0" },
  donutRing: {
    width: 130,
    height: 130,
    borderRadius: "50%",
    background:
      "conic-gradient(#52c41a 0deg, #52c41a 240deg, #faad14 240deg, #faad14 360deg)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  donutInner: {
    width: 90,
    height: 90,
    borderRadius: "50%",
    background: "var(--card)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
  donutNum: {
    fontFamily: "var(--mono)",
    fontWeight: 700,
    fontSize: 22,
    lineHeight: 1,
  },
  donutSub: {
    fontFamily: "var(--mono)",
    fontSize: 10,
    color: "var(--text3)",
    marginTop: 2,
  },
  legend: { display: "flex", flexDirection: "column", gap: 10 },
  legendItem: { display: "flex", alignItems: "center", gap: 10 },
  legendDot: { width: 10, height: 10, borderRadius: "50%", flexShrink: 0 },
  legendLabel: {
    fontFamily: "var(--font)",
    fontSize: 13,
    color: "var(--text2)",
    flex: 1,
  },
  legendVal: {
    fontFamily: "var(--mono)",
    fontSize: 14,
    fontWeight: 600,
    color: "var(--text)",
  },
};

export default DashboardPage;
