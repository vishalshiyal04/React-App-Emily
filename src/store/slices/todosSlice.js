import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const BASE_URL = "https://dummyjson.com";

export const fetchTodos = createAsyncThunk(
  "todos/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axios.get(`${BASE_URL}/todos?limit=30`);
      return data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch todos.",
      );
    }
  },
);

export const addTodo = createAsyncThunk(
  "todos/add",
  async (todoData, { rejectWithValue }) => {
    try {
      const { data } = await axios.post(`${BASE_URL}/todos/add`, {
        todo: todoData.todo,
        completed: todoData.completed || false,
        userId: 1,
      });
      return data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to add todo.",
      );
    }
  },
);

export const editTodo = createAsyncThunk(
  "todos/edit",
  async ({ id, ...todoData }, { rejectWithValue }) => {
    try {
      const { data } = await axios.put(`${BASE_URL}/todos/${id}`, todoData);
      return data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to update todo.",
      );
    }
  },
);

export const removeTodo = createAsyncThunk(
  "todos/remove",
  async (id, { rejectWithValue }) => {
    try {
      await axios.delete(`${BASE_URL}/todos/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to delete todo.",
      );
    }
  },
);

const todosSlice = createSlice({
  name: "todos",
  initialState: {
    items: [],
    total: 0,
    loading: false,
    error: null,
    filter: "all",
  },
  reducers: {
    setFilter(state, action) {
      state.filter = action.payload;
    },
    toggleTodoLocally(state, action) {
      const todo = state.items.find((t) => t.id === action.payload);
      if (todo) todo.completed = !todo.completed;
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.todos;
        state.total = action.payload.total;
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    builder
      .addCase(addTodo.pending, (state) => {
        state.loading = true;
      })
      .addCase(addTodo.fulfilled, (state, action) => {
        state.loading = false;
        state.items.unshift(action.payload);
        state.total += 1;
      })
      .addCase(addTodo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    builder
      .addCase(editTodo.pending, (state) => {
        state.loading = true;
      })
      .addCase(editTodo.fulfilled, (state, action) => {
        state.loading = false;
        const idx = state.items.findIndex((t) => t.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(editTodo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    builder
      .addCase(removeTodo.pending, (state) => {
        state.loading = true;
      })
      .addCase(removeTodo.fulfilled, (state, action) => {
        state.loading = false;
        state.items = state.items.filter((t) => t.id !== action.payload);
        state.total -= 1;
      })
      .addCase(removeTodo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setFilter, toggleTodoLocally, clearError } = todosSlice.actions;
export default todosSlice.reducer;

export const selectTodos = (state) => state.todos.items;
export const selectTodosTotal = (state) => state.todos.total;
export const selectTodosLoading = (state) => state.todos.loading;
export const selectTodosFilter = (state) => state.todos.filter;
export const selectFilteredTodos = (state) => {
  const { items, filter } = state.todos;
  if (filter === "active") return items.filter((t) => !t.completed);
  if (filter === "completed") return items.filter((t) => t.completed);
  return items;
};
