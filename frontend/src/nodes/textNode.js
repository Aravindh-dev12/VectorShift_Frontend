import { useState, useMemo } from 'react';
import { BaseNode } from './baseNode';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');

  const varRegex = /\{\{\s*([A-Za-z_$][\w$]*)\s*\}\}/g;
  const variables = useMemo(() => {
    const set = new Set();
    let m;
    while ((m = varRegex.exec(currText)) !== null) {
      set.add(m[1]);
    }
    return Array.from(set);
  }, [currText]);

  const computedWidth = Math.min(420, Math.max(200, 80 + Math.min(300, currText.length * 6)));
  const lineCount = currText.split('\n').length;
  const computedHeight = Math.min(300, 40 + lineCount * 20);

  return (
    <BaseNode
      id={id}
      title="Text"
      leftTargets={variables.map((v) => ({ id: v }))}
      rightSources={[{ id: 'output' }]}
      width={computedWidth}
      height={computedHeight}
    >
      <div>
        <textarea
          value={currText}
          onChange={(e) => setCurrText(e.target.value)}
          rows={Math.max(1, Math.min(8, lineCount))}
          style={{ width: '100%', resize: 'none', boxSizing: 'border-box' }}
        />
      </div>
    </BaseNode>
  );
};
