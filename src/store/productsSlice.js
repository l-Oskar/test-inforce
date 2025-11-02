import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { productAPI } from "../services/api";

export const fetchProducts = createAsyncThunk("products/fetchAll", async () => {
  return await productAPI.getAll();
});

export const createProduct = createAsyncThunk(
  "products/create",
  async (productData) => {
    return await productAPI.create(productData);
  }
);

export const updateProduct = createAsyncThunk(
  "products/update",
  async ({ id, ...productData }) => {
    return await productAPI.update(id, productData);
  }
);

export const deleteProduct = createAsyncThunk("products/delete", async (id) => {
  return await productAPI.delete(id);
});

const productSlice = createSlice({
  name: "products",
  initialState: {
    items: [],
    status: "idle",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        const index = state.items.findIndex(
          (item) => item.id === action.payload.id
        );
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.items = state.items.filter(
          (product) => product.id !== action.payload
        );
      });
  },
});

export default productSlice.reducer;
