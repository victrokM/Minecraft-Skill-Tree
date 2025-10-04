import { ReactFlow } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import SkillNode from "../SkillNode/Skillnode";
import CustomOutlineStepEdge from "../CustomOutlineStepEdge";
import { useEffect, useMemo } from "react";
import { Actions } from "../../slice";
import { useAppDispatch, useAppSelector } from "../../store";
import { getLayoutedElements } from "../../util/dagreLayout";

const nodeTypes = {
  achievement: SkillNode,
};

const edgeTypes = {
  achievementEdge: CustomOutlineStepEdge,
};

function SkillTree() {
  const dispatch = useAppDispatch();
  const { rfNodes, rfEdges, status } = useAppSelector((s) => s.entities);

  useEffect(() => {
    if (status === "idle") {
      void dispatch(Actions.fetchAndNormalizeAchievements());
    }
  }, [dispatch, status]);

  const { nodes, edges } = useMemo(() => {
    if (!rfNodes.length) return { nodes: [], edges: [] };
    return getLayoutedElements(rfNodes, rfEdges, {
      nodeWidth: 45,
      nodeHeight: 32,
      nodesep: 65,
      ranksep: 50,
    });
  }, [rfNodes, rfEdges]);

  return (
    <div
      style={{
        height: "min(80vh, 400px)",
        width: "100%",
        background: "url(Background.jpg) #d3d3d3 50% / cover",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
        zIndex: 0,
        boxShadow: "-5px -5px 4px #00000080 inset, 5px 5px 5px #00000080 inset",
      }}
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        nodesConnectable={false}
        panOnDrag={false}
        fitView
        defaultEdgeOptions={{ type: "achievementEdge" }}
        panOnScroll={false}
        zoomOnDoubleClick={false}
        zoomOnScroll={false}
        edgesFocusable={false}
      >
      </ReactFlow>
    </div>
  );
}

export default SkillTree;
