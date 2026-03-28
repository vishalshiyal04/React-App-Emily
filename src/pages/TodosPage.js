import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Button,
  Input,
  Modal,
  Form,
  Tag,
  Checkbox,
  Popconfirm,
  message,
  Space,
  Select,
  Empty,
} from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  CheckCircleFilled,
  ClockCircleOutlined,
} from "@ant-design/icons";
import {
  fetchTodos,
  addTodo,
  editTodo,
  removeTodo,
  setFilter,
  toggleTodoLocally,
  selectFilteredTodos,
  selectTodosTotal,
  selectTodosLoading,
  selectTodosFilter,
  selectTodos,
} from "../store/slices/todosSlice";

const { Option } = Select;

const TodosPage = () => {
  const dispatch = useDispatch();
  const filteredTodos = useSelector(selectFilteredTodos);
  const allTodos = useSelector(selectTodos);
  const total = useSelector(selectTodosTotal);
  const loading = useSelector(selectTodosLoading);
  const filter = useSelector(selectTodosFilter);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);
  const [form] = Form.useForm();

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  const completedCount = allTodos.filter((t) => t.completed).length;
  const activeCount = allTodos.filter((t) => !t.completed).length;

  const openCreate = () => {
    setEditingTodo(null);
    form.resetFields();
    setModalOpen(true);
  };

  const openEdit = (todo) => {
    setEditingTodo(todo);
    form.setFieldsValue({ todo: todo.todo, completed: todo.completed });
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    const res = await dispatch(removeTodo(id));
    if (!res.error) message.success("Todo deleted");
    else message.error("Failed to delete");
  };

  const handleToggle = async (todo) => {
    dispatch(toggleTodoLocally(todo.id));
    await dispatch(editTodo({ id: todo.id, completed: !todo.completed }));
  };

  const handleSubmit = async (values) => {
    let res;
    if (editingTodo) {
      res = await dispatch(editTodo({ id: editingTodo.id, ...values }));
    } else {
      res = await dispatch(addTodo(values));
    }
    if (!res.error) {
      message.success(editingTodo ? "Todo updated!" : "Todo added!");
      setModalOpen(false);
      form.resetFields();
      setEditingTodo(null);
    } else {
      message.error("Operation failed.");
    }
  };

  return (
    <div className="fade-in">
      <div style={styles.pageHeader}>
        <div>
          <h1 style={styles.pageTitle}>Todos</h1>
          <p style={styles.pageSub}>
            Full CRUD via <code style={styles.code}>dummyjson.com/todos</code>
          </p>
        </div>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={openCreate}
          style={styles.primaryBtn}
        >
          New Todo
        </Button>
      </div>

      <div style={styles.statsRow}>
        <div style={styles.statChip}>
          <span style={styles.statNum}>{total}</span>
          <span style={styles.statLabel}>Total</span>
        </div>
        <div style={{ ...styles.statChip, borderColor: "rgba(82,196,26,0.3)" }}>
          <span style={{ ...styles.statNum, color: "#52c41a" }}>
            {completedCount}
          </span>
          <span style={styles.statLabel}>Completed</span>
        </div>
        <div
          style={{ ...styles.statChip, borderColor: "rgba(250,173,20,0.3)" }}
        >
          <span style={{ ...styles.statNum, color: "#faad14" }}>
            {activeCount}
          </span>
          <span style={styles.statLabel}>Active</span>
        </div>
        <div
          style={{ ...styles.statChip, borderColor: "rgba(108,99,255,0.3)" }}
        >
          <span style={{ ...styles.statNum, color: "var(--accent)" }}>
            {total > 0 ? Math.round((completedCount / total) * 100) : 0}%
          </span>
          <span style={styles.statLabel}>Done</span>
        </div>
      </div>

      <div style={styles.filterRow}>
        <span style={styles.filterLabel}>Show:</span>
        {["all", "active", "completed"].map((f) => (
          <Button
            key={f}
            size="small"
            type={filter === f ? "primary" : "text"}
            onClick={() => dispatch(setFilter(f))}
            style={{
              fontFamily: "var(--mono)",
              fontSize: 12,
              borderRadius: 6,
              ...(filter === f
                ? { background: "var(--accent)", borderColor: "var(--accent)" }
                : { color: "var(--text3)" }),
            }}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </Button>
        ))}
      </div>

      <div style={styles.list}>
        {loading && filteredTodos.length === 0 ? (
          <div style={styles.emptyWrap}>
            <div style={styles.loadingDots}>Loading todos...</div>
          </div>
        ) : filteredTodos.length === 0 ? (
          <Empty
            description={
              <span style={{ color: "var(--text3)" }}>No todos found</span>
            }
          />
        ) : (
          filteredTodos.map((todo, idx) => (
            <div
              key={todo.id}
              style={{
                ...styles.todoItem,
                animationDelay: `${idx * 0.03}s`,
                opacity: todo.completed ? 0.6 : 1,
              }}
              className="fade-in"
            >
              <div style={styles.todoLeft}>
                <Checkbox
                  checked={todo.completed}
                  onChange={() => handleToggle(todo)}
                  style={{ marginRight: 12 }}
                />
                <div>
                  <span
                    style={{
                      ...styles.todoText,
                      textDecoration: todo.completed ? "line-through" : "none",
                      color: todo.completed ? "var(--text3)" : "var(--text)",
                    }}
                  >
                    {todo.todo}
                  </span>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      marginTop: 4,
                    }}
                  >
                    <Tag
                      icon={
                        todo.completed ? (
                          <CheckCircleFilled />
                        ) : (
                          <ClockCircleOutlined />
                        )
                      }
                      color={todo.completed ? "success" : "warning"}
                      style={{
                        fontFamily: "var(--mono)",
                        fontSize: 10,
                        margin: 0,
                      }}
                    >
                      {todo.completed ? "Done" : "Active"}
                    </Tag>
                    <span style={styles.todoId}>#{todo.id}</span>
                  </div>
                </div>
              </div>
              <Space>
                <Button
                  type="text"
                  size="small"
                  icon={<EditOutlined />}
                  onClick={() => openEdit(todo)}
                  style={{ color: "var(--accent)" }}
                />
                <Popconfirm
                  title="Delete this todo?"
                  onConfirm={() => handleDelete(todo.id)}
                  okText="Yes"
                  cancelText="No"
                >
                  <Button
                    type="text"
                    size="small"
                    icon={<DeleteOutlined />}
                    style={{ color: "#ff4d4f" }}
                  />
                </Popconfirm>
              </Space>
            </div>
          ))
        )}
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
            {editingTodo ? "Edit Todo" : "New Todo"}
          </span>
        }
        open={modalOpen}
        onCancel={() => {
          setModalOpen(false);
          form.resetFields();
          setEditingTodo(null);
        }}
        onOk={() => form.submit()}
        okText={editingTodo ? "Update" : "Add"}
        okButtonProps={{ style: styles.primaryBtn }}
        width={440}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          style={{ marginTop: 20 }}
        >
          <Form.Item
            name="todo"
            label={<span style={styles.formLabel}>Task description</span>}
            rules={[{ required: true, message: "Please enter a task" }]}
          >
            <Input.TextArea
              rows={3}
              placeholder="What needs to be done?"
              style={{ borderRadius: 8 }}
            />
          </Form.Item>
          {editingTodo && (
            <Form.Item name="completed" valuePropName="checked">
              <Checkbox
                style={{ color: "var(--text2)", fontFamily: "var(--font)" }}
              >
                Mark as completed
              </Checkbox>
            </Form.Item>
          )}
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
  statsRow: { display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" },
  statChip: {
    background: "var(--card)",
    border: "1px solid var(--border)",
    borderRadius: 10,
    padding: "12px 18px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 2,
    minWidth: 80,
  },
  statNum: {
    fontFamily: "var(--mono)",
    fontWeight: 700,
    fontSize: 22,
    color: "var(--text)",
  },
  statLabel: {
    fontFamily: "var(--mono)",
    fontSize: 10,
    color: "var(--text3)",
    textTransform: "uppercase",
    letterSpacing: "0.06em",
  },
  filterRow: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    marginBottom: 16,
  },
  filterLabel: {
    fontFamily: "var(--mono)",
    fontSize: 11,
    color: "var(--text3)",
    marginRight: 4,
  },
  list: {
    background: "var(--card)",
    border: "1px solid var(--border)",
    borderRadius: 12,
    overflow: "hidden",
  },
  todoItem: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "14px 18px",
    borderBottom: "1px solid var(--border)",
    transition: "background 0.15s",
  },
  todoLeft: { display: "flex", alignItems: "center", flex: 1, minWidth: 0 },
  todoText: { fontFamily: "var(--font)", fontSize: 14, lineHeight: 1.4 },
  todoId: { fontFamily: "var(--mono)", fontSize: 10, color: "var(--text3)" },
  emptyWrap: { padding: "40px", textAlign: "center" },
  loadingDots: {
    fontFamily: "var(--mono)",
    color: "var(--text3)",
    fontSize: 14,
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

export default TodosPage;
