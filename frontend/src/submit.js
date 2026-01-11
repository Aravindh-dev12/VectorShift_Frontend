import { useCallback } from 'react';
import { useStore } from './store';

export const SubmitButton = () => {
  const nodes = useStore((s) => s.nodes);
  const edges = useStore((s) => s.edges);

  const handleSubmit = useCallback(async () => {
    try {
      const resp = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });
      const data = await resp.json();
      alert(`Nodes: ${data.num_nodes}\nEdges: ${data.num_edges}\nIs DAG: ${data.is_dag}`);
    } catch (err) {
      alert('Failed to submit pipeline: ' + (err.message || err));
    }
  }, [nodes, edges]);

  return (
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '8px 0'}}>
      <button type="button" onClick={handleSubmit}>Submit</button>
    </div>
  );
}
