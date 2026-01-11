import { BaseNode } from './baseNode';

export const RandomNode = ({ id }) => {
  return (
    <BaseNode id={id} title="Random" rightSources={[{id: 'value'}]}>
      <div>Generates a value</div>
    </BaseNode>
  );
};
