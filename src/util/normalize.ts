import { Edge, Node, Position } from "@xyflow/react";
import {
  NormalizedAchievement,
  NormalizedMap,
  NormalizeRFResult,
  RawAchievement,
  SkillData,
} from "../types/skillTree.inteface";

const NODE_SIZE = 64;
let idCounter = 0;
const generateUniqueId = (): string =>
  `achievement_${Date.now()}_${Math.random().toString(36).slice(2, 9)}_${idCounter++}`;

export const normalizeAchievementsTree = (
  node: RawAchievement,
  parentId: string | null = null,
  depth = 0,
  nextRowPerDepth: Map<number, number> = new Map()
): NormalizeRFResult => {
  const nodeId = generateUniqueId();

  const normalizedNode: NormalizedAchievement = {
    id: nodeId,
    name: node.name,
    description: node.description,
    image: node.image,
    parentId,
    childrenIds: [],
    completed: false,
    originalName: node.name,
  };

  const nodesById: NormalizedMap = { [nodeId]: normalizedNode };

  const rfNodes: Node<SkillData>[] = [{
    id: nodeId,
    type: "achievement",
    position: { x: depth * 0, y: 0 },
    data: {
      imageUrl: node.image ?? "",
      name: node.name,
      description: node.description,
      size: NODE_SIZE,
    },
    sourcePosition: Position.Right,
    targetPosition: Position.Left,
    draggable: false,
  }];

  const rfEdges: Edge[] = [];
  if (parentId) {
    rfEdges.push({
      id: `edge_${parentId}--${nodeId}`,
      source: parentId,
      target: nodeId,
      type: "achievementEdge",
    });
  }

  for (const child of node.children ?? []) {
    const childRes = normalizeAchievementsTree(child, nodeId, depth + 1, nextRowPerDepth);
    normalizedNode.childrenIds.push(childRes.rootId);
    Object.assign(nodesById, childRes.nodes);
    rfNodes.push(...childRes.rfNodes);
    rfEdges.push(...childRes.rfEdges);
  }

  return { nodes: nodesById, rootId: nodeId, rfNodes, rfEdges };
};
