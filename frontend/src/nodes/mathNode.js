import { BaseNode } from './baseNode';

export const MathNode = ({ id }) => {
  return (
    <BaseNode id={id} title="Math" leftTargets={[{id: 'x'}, {id: 'y'}]} rightSources={[{id: 'result'}]}>
      <div>Simple math operator</div>
    </BaseNode>
  );
};
