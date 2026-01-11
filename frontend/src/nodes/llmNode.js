import { BaseNode } from './baseNode';

export const LLMNode = ({ id }) => {
  return (
    <BaseNode
      id={id}
      title="LLM"
      leftTargets={[{ id: 'system' }, { id: 'prompt' }]}
      rightSources={[{ id: 'response' }]}
    >
      <div>This is a LLM.</div>
    </BaseNode>
  );
};
