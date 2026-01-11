import { BaseNode } from './baseNode';

export const FilterNode = ({ id }) => {
  return (
    <BaseNode id={id} title="Filter" leftTargets={[{id: 'list'}]} rightSources={[{id: 'filtered'}]}>
      <div>Filter items</div>
    </BaseNode>
  );
};
