from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Edge(BaseModel):
    id: str = None
    source: str
    target: str
    sourceHandle: str = None
    targetHandle: str = None

class Node(BaseModel):
    id: str
    type: str = None
    data: Dict[str, Any] = None
    position: Dict[str, float] = None

class PipelinePayload(BaseModel):
    nodes: List[Node]
    edges: List[Edge]

def check_is_dag(nodes, edges):
    adj = {n['id']: [] for n in nodes}
    for e in edges:
        if e.source in adj:
            adj[e.source].append(e.target)
    visited = set()
    recstack = set()
    def dfs(u):
        visited.add(u)
        recstack.add(u)
        for v in adj.get(u, []):
            if v not in visited:
                if dfs(v):
                    return True
            elif v in recstack:
                return True
        recstack.remove(u)
        return False
    for node_id in adj:
        if node_id not in visited:
            if dfs(node_id):
                return False
    return True

@app.get("/")
def read_root():
    return {"Ping": "Pong"}

@app.post("/pipelines/parse")
def parse_pipeline(payload: PipelinePayload):
    num_nodes = len(payload.nodes)
    num_edges = len(payload.edges)
    is_dag = check_is_dag([n.dict() for n in payload.nodes], [e.dict() for e in payload.edges])
    return {"num_nodes": num_nodes, "num_edges": num_edges, "is_dag": is_dag}
