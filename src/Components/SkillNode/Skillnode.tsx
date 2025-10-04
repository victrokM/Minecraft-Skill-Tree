import {
  Handle,
  Node,
  Position,
  useNodeId,
  type NodeProps,
} from "@xyflow/react";
import Cube from "./Cube";
import Modal from "../Modal";
import { useRef, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../store";
import { Actions } from "../../slice";
import { SkillData } from "../../types/skillTree.inteface";

export default function SkillNode({ data }: NodeProps<Node<SkillData>>) {
  const { imageUrl, size = 68, name, description } = data;
  const nodeId = useNodeId();
  const dispatch = useAppDispatch();

  const complete = useAppSelector((selector) =>
    Boolean(selector.entities.nodes[nodeId ?? ""]?.completed)
  );

  const unlocked = useAppSelector((selector) => {
    const node = selector.entities.nodes[nodeId ?? ""];
    const isRoot = !node?.parentId || nodeId === selector.entities.rootId;
    const parentCompleted = node?.parentId
      ? selector.entities.nodes[node.parentId]?.completed
      : false;
    return isRoot || Boolean(parentCompleted);
  });

  const onClick = () => {
    if (!unlocked) return;
    dispatch(Actions.toggleAchievementCompleted(nodeId ?? ""));
  };

  const ref = useRef<HTMLDivElement>(null);
  const [tip, setTip] = useState<{ left: number; top: number } | null>(null);

  const show = () => {
    const nodeReference = ref.current!.getBoundingClientRect();
    setTip({ left: nodeReference.right + 8, top: nodeReference.top });
  };

  return (
    <div
      ref={ref}
      style={{ cursor: "default", position: "relative" }}
      onMouseEnter={show} onMouseLeave={() => setTip(null)}
      tabIndex={0}
      onClick={onClick}
    >
      {tip && <Modal description={description ?? ""} title={name ?? ""} position={tip} />}
      <Cube
        imageUrl={imageUrl}
        size={size}
        key={name}
        complete={complete}
        unlocked={unlocked}
      />
      <Handle
        id="in"
        type="target"
        position={Position.Left}
        style={{
          opacity: 0,
          left: 6,
          background: "transparent",
          border: 0,
          width: 0,
          height: 0,
          zIndex: -1,
        }}
      />
      <Handle
        id="out"
        type="source"
        position={Position.Right}
        style={{
          opacity: 0,
          right: 8,
          background: "transparent",
          border: 0,
          width: 0,
          height: 0,
          zIndex: -1,
        }}
      />
    </div>
  );
}
