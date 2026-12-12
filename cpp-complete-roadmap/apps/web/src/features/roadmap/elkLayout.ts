import ELK from "elkjs/lib/elk.bundled.js";
import type { Edge, Node } from "@xyflow/react";

const elk = new ELK();

export function getNodeDimensions(type: string): { width: number; height: number } {
  switch (type) {
    case "stage":
      return { width: 260, height: 76 };
    case "phase":
      return { width: 255, height: 98 };
    case "topic":
      return { width: 245, height: 84 };
    default:
      return { width: 230, height: 64 };
  }
}

export async function layoutGraphWithElk<T extends Record<string, unknown>>(
  nodes: Array<Node<T>>,
  edges: Edge[],
): Promise<Array<Node<T>>> {
  if (nodes.length === 0) return [];

  const elkGraph = {
    id: "root",
    layoutOptions: {
      "elk.algorithm": "layered",
      "elk.direction": "RIGHT",
      "elk.spacing.nodeNode": "28",
      "elk.layered.spacing.nodeNodeBetweenLayers": "64",
      "elk.layered.crossingMinimization.strategy": "LAYER_SWEEP",
    },
    children: nodes.map((node) => {
      const dims = getNodeDimensions(node.type ?? "phase");
      return {
        id: node.id,
        width: dims.width,
        height: dims.height,
      };
    }),
    edges: edges.map((edge) => ({
      id: edge.id,
      sources: [edge.source],
      targets: [edge.target],
    })),
  };

  const laidOut = await elk.layout(elkGraph);
  const posMap = new Map<string, { x: number; y: number }>();
  for (const child of laidOut.children ?? []) {
    posMap.set(child.id, { x: child.x ?? 0, y: child.y ?? 0 });
  }

  return nodes.map((node) => ({
    ...node,
    position: posMap.get(node.id) ?? { x: 0, y: 0 },
  }));
}
