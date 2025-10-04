import dagre from "@dagrejs/dagre";
import type { Edge, Node } from "@xyflow/react";

interface LayoutOpts {
  nodeWidth?: number;
  nodeHeight?: number;
  nodesep?: number;
  ranksep?: number;
}

const DEFAULT_NODE_W = 42;
const DEFAULT_NODE_H = 42;

export function getLayoutedElements<
  T extends Record<string, unknown> = Record<string, unknown>,
>(
  nodes: Node<T>[],
  edges: Edge[],
  {
    nodeWidth = DEFAULT_NODE_W,
    nodeHeight = DEFAULT_NODE_H,
    nodesep = 80,
    ranksep = 140,
  }: LayoutOpts = {}
): { nodes: Node<T>[]; edges: Edge[] } {
  const graph = new dagre.graphlib.Graph({ multigraph: false, compound: false });
  graph.setDefaultEdgeLabel(() => ({}));
  graph.setGraph({
    rankdir: "LR",
    nodesep,
    ranksep,
  });

  nodes.forEach((node) => {
    const width = Number(node.measured?.width ?? node.width ?? nodeWidth);
    const height = Number(node.measured?.height ?? node.height ?? nodeHeight);
    graph.setNode(node.id, { width: width, height: height });
  });

  edges.forEach((edge) => {
    if (edge.source && edge.target) graph.setEdge(edge.source, edge.target);
  });

  dagre.layout(graph);

  const laidNodes = nodes.map((node) => {
    const graphNode = graph.node(node.id);

    const width = Number(graphNode?.width ?? node.measured?.width ?? nodeWidth);
    const height = Number(graphNode?.height ?? node.measured?.height ?? nodeHeight);
    const coorX = Number(graphNode?.x ?? 0);
    const coorY = Number(graphNode?.y ?? 0);

    return {
      ...node,
      position: { x: coorX - width / 2, y: coorY - height / 2 },
    };
  });

  return { nodes: laidNodes, edges };
}
