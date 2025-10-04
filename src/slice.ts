import {
  createSlice,
  createAsyncThunk,
  PayloadAction
} from "@reduxjs/toolkit";
import type { Node, Edge } from "@xyflow/react";
import {
  NormalizedMap,
  RawAchievement,
  SkillData,
} from "./types/skillTree.inteface";
import { normalizeAchievementsTree } from "./util/normalize";

export interface SliceState {
  nodes: NormalizedMap;
  rootId: string | null;
  rfNodes: Node<SkillData>[];
  rfEdges: Edge[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: SliceState = {
  nodes: {},
  rootId: null,
  rfNodes: [],
  rfEdges: [],
  status: "idle",
  error: null,
};

export const fetchAndNormalizeAchievements = createAsyncThunk(
  "Minecraft-Skill-Tree/fetchAndNormalize",
  async (_, { rejectWithValue }) => {
    const URL = "https://minecraft.capta.co/BaseSkillTree.json";

    try {
      const response = await fetch(URL);
      if (response.ok) {
        const rawData = (await response.json()) as RawAchievement;
        return normalizeAchievementsTree(rawData);
      } else {
        console.warn(
          `[fetchAndNormalize] remoto no OK: ${response.status} ${response.statusText}`
        );
      }
    } catch (err) {
      console.warn("[fetchAndNormalize] fallo fetch remoto:", err);
    }

    try {
      const mod = await import("../skills.json");
      const localRaw = mod.default as RawAchievement;
      return normalizeAchievementsTree(localRaw);
    } catch (err) {
      console.error(
        "[fetchAndNormalize] también falló el fallback local:",
        err
      );
      const msg = "No se pudo cargar ni remoto ni local (skills.json).";
      return rejectWithValue(msg);
    }
  }
);

export const slice = createSlice({
  name: "Minecraft-Skill-Tree",
  initialState,
  reducers: {
    toggleAchievementCompleted: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      const node = state.nodes[id];
      node.completed = true;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAndNormalizeAchievements.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchAndNormalizeAchievements.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.nodes = action.payload.nodes;
        state.rootId = action.payload.rootId;
        state.rfNodes = action.payload.rfNodes;
        state.rfEdges = action.payload.rfEdges;
      })
      .addCase(fetchAndNormalizeAchievements.rejected, (state, action) => {
        state.status = "failed";
        state.error =
          (action.payload as string) ??
          action.error.message ??
          "Fallo en la carga.";
        state.nodes = {};
        state.rootId = null;
        state.rfNodes = [];
        state.rfEdges = [];
      });
  },
});

export const Actions = { ...slice.actions, fetchAndNormalizeAchievements };
export default slice.reducer;
