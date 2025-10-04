import type { Node, Edge } from "@xyflow/react";

export interface RawAchievement {
  name: string;
  description: string;
  image?: string;
  children?: RawAchievement[];
}

export interface SkillData extends Record<string, unknown> {
  imageUrl: string;
  name: string;
  description?: string;
  size?: number;
  completed?: boolean;
}

export interface NormalizedAchievement {
  id: string;
  name: string;
  description: string;
  image?: string;
  parentId: string | null;
  childrenIds: string[];
  completed: boolean;
  originalName: string;
}

export type NormalizedMap = Record<string, NormalizedAchievement>;

export interface NormalizeRFResult {
  nodes: NormalizedMap;
  rootId: string;
  rfNodes: Node<SkillData>[];
  rfEdges: Edge[];
}
