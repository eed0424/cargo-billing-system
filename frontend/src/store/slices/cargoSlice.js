import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import cargoService from '../../services/cargoService';

const initialState = {
  cargoList: [],
  cargo: null,
  isLoading: false,
  isError: false,
  isSuccess: false,
  message: ''
};

// Get all cargo
export const getAllCargo = createAsyncThunk(
  'cargo/getAll',
  async (params = {}, thunkAPI) => {
    try {
      return await cargoService.getAllCargo(params);
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Get single cargo
export const getCargo = createAsyncThunk(
  'cargo/getOne',
  async (id, thunkAPI) => {
    try {
      return await cargoService.getCargo(id);
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Create cargo
export const createCargo = createAsyncThunk(
  'cargo/create',
  async (cargoData, thunkAPI) => {
    try {
      return await cargoService.createCargo(cargoData);
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Update cargo
export const updateCargo = createAsyncThunk(
  'cargo/update',
  async ({ id, cargoData }, thunkAPI) => {
    try {
      return await cargoService.updateCargo(id, cargoData);
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Delete cargo
export const deleteCargo = createAsyncThunk(
  'cargo/delete',
  async (id, thunkAPI) => {
    try {
      return await cargoService.deleteCargo(id);
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      return thunkAPI.rejectWithValue(message);
    }
  }
);

export const cargoSlice = createSlice({
  name: 'cargo',
  initialState,
  reducers: {
    reset: (state) => {
      state.isLoading = false;
      state.isError = false;
      state.isSuccess = false;
      state.message = '';
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAllCargo.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getAllCargo.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.cargoList = action.payload;
      })
      .addCase(getAllCargo.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(getCargo.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getCargo.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.cargo = action.payload;
      })
      .addCase(getCargo.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(createCargo.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createCargo.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.cargoList.push(action.payload);
      })
      .addCase(createCargo.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(updateCargo.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateCargo.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.cargoList = state.cargoList.map(cargo =>
          cargo._id === action.payload._id ? action.payload : cargo
        );
      })
      .addCase(updateCargo.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(deleteCargo.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteCargo.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.cargoList = state.cargoList.filter(
          cargo => cargo._id !== action.payload.id
        );
      })
      .addCase(deleteCargo.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      });
  }
});

export const { reset } = cargoSlice.actions;
export default cargoSlice.reducer;