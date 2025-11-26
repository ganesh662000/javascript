"use strict";

var graph = {};

function addVertex(vertex) {
  if (!graph[vertex]) {
    graph[vertex] = [];
  }
}

function addEdge(v1, v2) {
  addVertex(v1);
  addVertex(v2);
  graph[v1].push(v2);
}

function printGraph() {
  for (var node in graph) {
    console.log("".concat(node, "->").concat(graph[node].join(','), " "));
  }
}

addVertex('A');
addVertex('B');
addVertex('C');
addEdge('A', 'B');
addEdge('A', 'C');
addEdge('B', 'D');
addEdge('D', 'E');
printGraph();