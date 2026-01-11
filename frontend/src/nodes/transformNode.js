import { BaseNode } from './baseNode';

export const TransformNode = ({ id }) => {
  return (
    <BaseNode id={id} title="Transform" leftTargets={[{id: 'in'}]} rightSources={[{id: 'out'}]}>
      <div>Transform data</div>
    </BaseNode>
  );
};
