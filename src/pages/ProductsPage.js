import React, { useEffect, useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Table,
  Button,
  Input,
  Tag,
  Modal,
  Form,
  InputNumber,
  Select,
  Popconfirm,
  message,
  Image,
  Space,
  Badge,
} from "antd";
import {
  PlusOutlined,
  SearchOutlined,
  EditOutlined,
  DeleteOutlined,
  ReloadOutlined,
} from "@ant-design/icons";
import {
  fetchProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  setSelectedProduct,
  clearSelectedProduct,
  selectProducts,
  selectProductsTotal,
  selectProductsLoading,
  selectSelectedProduct,
  selectPagination,
  setPagination,
} from "../store/slices/productsSlice";

const { Option } = Select;

const CATEGORIES = [
  "smartphones",
  "laptops",
  "fragrances",
  "skincare",
  "groceries",
  "home-decoration",
  "furniture",
  "tops",
  "womens-dresses",
  "womens-shoes",
  "mens-shirts",
  "mens-shoes",
  "mens-watches",
  "womens-watches",
  "womens-bags",
  "womens-jewellery",
  "sunglasses",
  "automotive",
  "motorcycle",
  "lighting",
];

const ProductsPage = () => {
  const dispatch = useDispatch();
  const products = useSelector(selectProducts);
  const total = useSelector(selectProductsTotal);
  const loading = useSelector(selectProductsLoading);
  const selectedProduct = useSelector(selectSelectedProduct);
  const pagination = useSelector(selectPagination);

  const [modalOpen, setModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [form] = Form.useForm();

  const loadProducts = useCallback(
    (page = 1, size = 10, search = "") => {
      const skip = (page - 1) * size;
      dispatch(fetchProducts({ limit: size, skip, search }));
    },
    [dispatch],
  );

  useEffect(() => {
    loadProducts(pagination.current, pagination.pageSize);
  }, []);

  const handleSearch = (value) => {
    setSearchText(value);
    dispatch(setPagination({ current: 1, pageSize: pagination.pageSize }));
    loadProducts(1, pagination.pageSize, value);
  };

  const handleTableChange = (pag) => {
    dispatch(setPagination({ current: pag.current, pageSize: pag.pageSize }));
    loadProducts(pag.current, pag.pageSize, searchText);
  };

  const openCreate = () => {
    setIsEditing(false);
    dispatch(clearSelectedProduct());
    form.resetFields();
    setModalOpen(true);
  };

  const openEdit = (record) => {
    setIsEditing(true);
    dispatch(setSelectedProduct(record));
    form.setFieldsValue(record);
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    const res = await dispatch(deleteProduct(id));
    if (!res.error) message.success("Product deleted");
    else message.error("Failed to delete product");
  };

  const handleSubmit = async (values) => {
    let res;
    if (isEditing && selectedProduct) {
      res = await dispatch(
        updateProduct({ id: selectedProduct.id, ...values }),
      );
    } else {
      res = await dispatch(createProduct(values));
    }
    if (!res.error) {
      message.success(isEditing ? "Product updated!" : "Product created!");
      setModalOpen(false);
      form.resetFields();
    } else {
      message.error("Operation failed.");
    }
  };

  const columns = [
    {
      title: "Product",
      key: "product",
      width: 280,
      render: (_, r) => (
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Image
            src={r.thumbnail}
            width={44}
            height={44}
            style={{ borderRadius: 8, objectFit: "cover" }}
            fallback="https://via.placeholder.com/44"
            preview={false}
          />
          <div>
            <div
              style={{
                color: "var(--text)",
                fontSize: 13,
                fontWeight: 500,
                fontFamily: "var(--font)",
              }}
            >
              {r.title}
            </div>
            <div
              style={{
                color: "var(--text3)",
                fontSize: 11,
                fontFamily: "var(--mono)",
              }}
            >
              #{r.id}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Category",
      dataIndex: "category",
      key: "category",
      render: (cat) => (
        <Tag color="purple" style={{ fontFamily: "var(--mono)", fontSize: 11 }}>
          {cat}
        </Tag>
      ),
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      render: (p) => (
        <span
          style={{
            color: "var(--accent3)",
            fontFamily: "var(--mono)",
            fontWeight: 600,
          }}
        >
          ${p}
        </span>
      ),
    },
    {
      title: "Stock",
      dataIndex: "stock",
      key: "stock",
      render: (s) => (
        <Badge
          count={s}
          style={{
            background: s > 20 ? "#52c41a" : s > 5 ? "#faad14" : "#ff4d4f",
            fontFamily: "var(--mono)",
          }}
          overflowCount={999}
        />
      ),
    },
    {
      title: "Rating",
      dataIndex: "rating",
      key: "rating",
      render: (r) => (
        <span style={{ fontFamily: "var(--mono)", color: "var(--text2)" }}>
          ⭐ {r?.toFixed(1)}
        </span>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      width: 110,
      render: (_, record) => (
        <Space>
          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={() => openEdit(record)}
            style={{ color: "var(--accent)" }}
          />
          <Popconfirm
            title="Delete this product?"
            onConfirm={() => handleDelete(record.id)}
            okText="Yes"
            cancelText="No"
          >
            <Button
              type="text"
              icon={<DeleteOutlined />}
              style={{ color: "#ff4d4f" }}
            />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div className="fade-in">
      <div style={styles.pageHeader}>
        <div>
          <h1 style={styles.pageTitle}>Products</h1>
          <p style={styles.pageSub}>
            Fetched from <code style={styles.code}>dummyjson.com/products</code>{" "}
            via Redux
          </p>
        </div>
        <Space>
          <Button
            icon={<ReloadOutlined />}
            onClick={() =>
              loadProducts(pagination.current, pagination.pageSize, searchText)
            }
            style={styles.ghostBtn}
          >
            Refresh
          </Button>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={openCreate}
            style={styles.primaryBtn}
          >
            Add Product
          </Button>
        </Space>
      </div>

      <Input
        prefix={<SearchOutlined style={{ color: "var(--text3)" }} />}
        placeholder="Search products..."
        allowClear
        onPressEnter={(e) => handleSearch(e.target.value)}
        onClear={() => handleSearch("")}
        style={{ ...styles.searchInput, marginBottom: 16 }}
      />

      <div style={styles.tableWrap}>
        <Table
          columns={columns}
          dataSource={products}
          rowKey="id"
          loading={loading}
          pagination={{
            current: pagination.current,
            pageSize: pagination.pageSize,
            total,
            showSizeChanger: true,
            showTotal: (t) => (
              <span
                style={{
                  fontFamily: "var(--mono)",
                  color: "var(--text3)",
                  fontSize: 12,
                }}
              >
                {t} products
              </span>
            ),
          }}
          onChange={handleTableChange}
          scroll={{ x: 700 }}
        />
      </div>

      <Modal
        title={
          <span
            style={{
              fontFamily: "var(--font)",
              fontWeight: 700,
              color: "var(--text)",
            }}
          >
            {isEditing ? "Edit Product" : "Add New Product"}
          </span>
        }
        open={modalOpen}
        onCancel={() => {
          setModalOpen(false);
          form.resetFields();
        }}
        onOk={() => form.submit()}
        okText={isEditing ? "Update" : "Create"}
        okButtonProps={{ style: styles.primaryBtn }}
        width={520}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          size="middle"
          style={{ marginTop: 20 }}
        >
          <Form.Item
            name="title"
            label={<span style={styles.formLabel}>Title</span>}
            rules={[{ required: true, message: "Title is required" }]}
          >
            <Input placeholder="Product name" />
          </Form.Item>

          <Form.Item
            name="description"
            label={<span style={styles.formLabel}>Description</span>}
          >
            <Input.TextArea rows={3} placeholder="Product description" />
          </Form.Item>

          <div style={{ display: "flex", gap: 12 }}>
            <Form.Item
              name="price"
              label={<span style={styles.formLabel}>Price ($)</span>}
              rules={[{ required: true, message: "Required" }]}
              style={{ flex: 1 }}
            >
              <InputNumber min={0} style={{ width: "100%" }} />
            </Form.Item>
            <Form.Item
              name="stock"
              label={<span style={styles.formLabel}>Stock</span>}
              rules={[{ required: true, message: "Required" }]}
              style={{ flex: 1 }}
            >
              <InputNumber min={0} style={{ width: "100%" }} />
            </Form.Item>
          </div>

          <Form.Item
            name="category"
            label={<span style={styles.formLabel}>Category</span>}
            rules={[{ required: true, message: "Category is required" }]}
          >
            <Select placeholder="Select a category">
              {CATEGORIES.map((c) => (
                <Option key={c} value={c}>
                  {c}
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="brand"
            label={<span style={styles.formLabel}>Brand</span>}
          >
            <Input placeholder="Brand name" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

const styles = {
  pageHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  pageTitle: {
    fontFamily: "var(--font)",
    fontWeight: 800,
    fontSize: 28,
    color: "var(--text)",
    letterSpacing: "-0.02em",
    marginBottom: 4,
  },
  pageSub: { fontFamily: "var(--font)", fontSize: 13, color: "var(--text3)" },
  code: {
    fontFamily: "var(--mono)",
    fontSize: 12,
    color: "var(--accent)",
    background: "rgba(108,99,255,0.1)",
    padding: "1px 6px",
    borderRadius: 4,
  },
  searchInput: { borderRadius: 8 },
  tableWrap: {
    background: "var(--card)",
    border: "1px solid var(--border)",
    borderRadius: 12,
    overflow: "hidden",
  },
  ghostBtn: {
    fontFamily: "var(--font)",
    borderColor: "var(--border)",
    color: "var(--text2)",
    background: "var(--bg3)",
    borderRadius: 8,
  },
  primaryBtn: {
    background: "var(--accent)",
    borderColor: "var(--accent)",
    borderRadius: 8,
    fontFamily: "var(--font)",
    fontWeight: 600,
  },
  formLabel: { color: "var(--text2)", fontFamily: "var(--font)", fontSize: 13 },
};

export default ProductsPage;
