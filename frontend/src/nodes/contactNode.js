import { BaseNode } from './baseNode';

export const ConcatNode = ({ id }) => {
  return (
    <BaseNode id={id} title="Concat" leftTargets={[{id: 'a'}, {id: 'b'}]} rightSources={[{id: 'out'}]}>
      <div>Concatenate inputs</div>
    </BaseNode>
  );
};
