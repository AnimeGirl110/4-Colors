class Vertex {
  constructor(x, y) {
    this.pos = {
      x: x,
      y: y,
    };
    this.color = null;
    this.edges = [];
  }

  addEdge(edge) {
    this.edges.push(edge);
  }
}

class Edge {
  constructor(vertex1, vertex2) {
    this.vertex1 = vertex1;
    this.vertex2 = vertex2;
  }
}

export default class Graph {
  constructor(width, height) {
    this.edges = [];
    this.vertices = [];
    this.dims = {
      width,
      height,
    };
  }
  addVertex(x, y) {
    this.vertices.push(new Vertex(x, y));
  }

  addEdge(vertex1, vertex2) {
    this.edges.push(new Edge(vertex1, vertex2));
  }

  drawVertices(context, width, height) {
    context.fillStyle = "white";
    for (let vertex of this.vertices) {
      context.fillRect(
        (vertex.pos.x / this.dims.width) * width,
        (vertex.pos.y / this.dims.height) * height,
        5,
        5,
      );
    }
  }
}
