import React from 'react';
import { Handle, Position } from 'reactflow';

export const BaseNode = ({ id, title, leftTargets = [], rightSources = [], width = 200, height = 80, children }) => {
  return (
    <div style={{ width, minHeight: height, border: '1px solid black', borderRadius: 6, padding: 8, background: '#fff' }}>
      {leftTargets.map((t, idx) => (
        <Handle
          key={`left-${t.id || idx}`}
          type="target"
          position={Position.Left}
          id={`${id}-in-${t.id || idx}`}
          style={{ top: `${(idx + 1) * (100 / (leftTargets.length + 1))}%` }}
        />
      ))}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ fontWeight: '600' }}>{title}</div>
        <div>{children}</div>
      </div>
      {rightSources.map((s, idx) => (
        <Handle
          key={`right-${s.id || idx}`}
          type="source"
          position={Position.Right}
          id={`${id}-out-${s.id || idx}`}
          style={{ top: `${(idx + 1) * (100 / (rightSources.length + 1))}%` }}
        />
      ))}
    </div>
  );
};
