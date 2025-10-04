import { BaseEdge, getSmoothStepPath, Position, type EdgeProps } from '@xyflow/react';

export default function CustomOutlineStepEdge(props: EdgeProps) {
  const { id, sourceX, sourceY, targetX, targetY } = props;

  const [edgePath] = getSmoothStepPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition: Position.Right,
    targetPosition: Position.Left,
    borderRadius: 3,
  });

  return (
    <>
      <BaseEdge id={`${id}-o`} path={edgePath} style={{ stroke: '#111', strokeWidth: 8, pointerEvents:'none' }} cursor={'none'} interactionWidth={0}/>
      <BaseEdge id={`${id}-i`} path={edgePath} style={{ stroke: '#fff', strokeWidth: 4, pointerEvents:'none' }} cursor={'none'} interactionWidth={0}/>
    </>
  );
}
