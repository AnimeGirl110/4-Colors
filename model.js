import Graph from "./graph.js";
import Outline from "./outline.js";

export default class Model {
  constructor() {
    console.log("   Initializing Model.");
    this.dims = {
      width: innerWidth,
      height: innerHeight,
    };
    this.canvas = document.createElement("canvas");
    this.canvas.width = this.dims.width;
    this.canvas.height = this.dims.height;
    this.context = this.canvas.getContext("2d", { willReadFrequently: true });

    this.graph = new Graph(this.dims.width, this.dims.height);
    this.outlines = [];
    for (let i = 0; i < 12; ++i) {
      let r = Math.random();
      this.outlines.push(
        new Outline(r, Math.random(), Math.random(), 0.2 * r, 20),
      );
    }

    this.draw();
    this.remove_anti_aliasing();
    this.fill_map();
   // this.find_edges();
  }

  draw() {
    this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    for (let outline of this.outlines) {
      outline.draw(this.canvas, this.context);
    }
  }

  remove_anti_aliasing() {
    const data = this.context.getImageData(
      0,
      0,
      this.canvas.width,
      this.canvas.height,
    );

    //remove anti-aliasing
    for (let i = 3; i < data.data.length; i += 4) {
      if (data.data[i] > 0) {
        data.data[i] = 255;
      }
    }
    this.context.putImageData(data, 0, 0);
  }

  fill_map() {
    const data = this.context.getImageData(
      0,
      0,
      this.canvas.width,
      this.canvas.height,
    );

    //shortcut
    const width = data.width;
    const height = data.height;
    // if (data.data[(frontier.y * width + frontier.x) * 4] > 0) {
    //   console.log("Hit border");
    //   return;
    // }

    for (let k = 3; k < data.data.length; k += 4) {
      if (data.data[k] > 0) continue;
      const r = Math.floor(256 * Math.random());
      const g = Math.floor(256 * Math.random());
      const b = Math.floor(256 * Math.random());
      // (k/4) is the position of a pixel, then Math.floor((k/4)/width)) to find the row
      let y = Math.floor(k / width / 4);
      // (k-3)/4 is the position of a pixel, then (k/4)%width to ignore the y-position (wrap around row)
      let x = ((k - 3) / 4) % width;
      let frontier = [{ x, y }];
      this.graph.addVertex(x, y);
      while (frontier.length) {
        const new_frontier = [];
        for (let point of frontier) {
          //check top, down, left, right, pixels if they are fillable, then adds them to frontier
          //up
          if (
            point.y > 0 &&
            data.data[((point.y - 1) * width + point.x) * 4 + 3] !== 255
          ) {
            new_frontier.push({ x: point.x, y: point.y - 1 });
            data.data[((point.y - 1) * width + point.x) * 4] = r;
            data.data[((point.y - 1) * width + point.x) * 4 + 1] = g;
            data.data[((point.y - 1) * width + point.x) * 4 + 2] = b;
            data.data[((point.y - 1) * width + point.x) * 4 + 3] = 255;
          } else {
          }
          //down
          if (
            point.y < height - 1 &&
            data.data[((point.y + 1) * width + point.x) * 4 + 3] !== 255
          ) {
            new_frontier.push({ x: point.x, y: point.y + 1 });
            data.data[((point.y + 1) * width + point.x) * 4] = r;
            data.data[((point.y + 1) * width + point.x) * 4 + 1] = g;
            data.data[((point.y + 1) * width + point.x) * 4 + 2] = b;
            data.data[((point.y + 1) * width + point.x) * 4 + 3] = 255;
          }
          //left
          if (
            point.x > 0 &&
            data.data[(point.y * width + point.x - 1) * 4 + 3] !== 255
          ) {
            new_frontier.push({ x: point.x - 1, y: point.y });
            data.data[(point.y * width + point.x - 1) * 4] = r;
            data.data[(point.y * width + point.x - 1) * 4 + 1] = g;
            data.data[(point.y * width + point.x - 1) * 4 + 2] = b;
            data.data[(point.y * width + point.x - 1) * 4 + 3] = 255;
          }
          //right
          if (
            point.x < width - 1 &&
            data.data[(point.y * width + point.x + 1) * 4 + 3] !== 255
          ) {
            new_frontier.push({ x: point.x + 1, y: point.y });
            data.data[(point.y * width + point.x + 1) * 4] = r;
            data.data[(point.y * width + point.x + 1) * 4 + 1] = g;
            data.data[(point.y * width + point.x + 1) * 4 + 2] = b;
            data.data[(point.y * width + point.x + 1) * 4 + 3] = 255;
          }
          //up-left diagonal
          if (
            point.y > 0 &&
            point.x > 0 &&
            data.data[((point.y - 1) * width + point.x - 1) * 4 + 3] !== 255
          ) {
            new_frontier.push({ x: point.x - 1, y: point.y - 1 });
            data.data[((point.y - 1) * width + point.x - 1) * 4] = r;
            data.data[((point.y - 1) * width + point.x - 1) * 4 + 1] = g;
            data.data[((point.y - 1) * width + point.x - 1) * 4 + 2] = b;
            data.data[((point.y - 1) * width + point.x - 1) * 4 + 3] = 255;
          }
          //up-right diagonal
          if (
            point.y > 0 &&
            point.x < width - 1 &&
            data.data[((point.y - 1) * width + point.x + 1) * 4 + 3] !== 255
          ) {
            new_frontier.push({ x: point.x + 1, y: point.y - 1 });
            data.data[((point.y - 1) * width + point.x + 1) * 4] = r;
            data.data[((point.y - 1) * width + point.x + 1) * 4 + 1] = g;
            data.data[((point.y - 1) * width + point.x + 1) * 4 + 2] = b;
            data.data[((point.y - 1) * width + point.x + 1) * 4 + 3] = 255;
          }
          //down-left
          if (
            point.y < height - 1 &&
            point.x > 0 &&
            data.data[((point.y + 1) * width + point.x - 1) * 4 + 3] !== 255
          ) {
            new_frontier.push({ x: point.x - 1, y: point.y + 1 });
            data.data[((point.y + 1) * width + point.x - 1) * 4] = r;
            data.data[((point.y + 1) * width + point.x - 1) * 4 + 1] = g;
            data.data[((point.y + 1) * width + point.x - 1) * 4 + 2] = b;
            data.data[((point.y + 1) * width + point.x - 1) * 4 + 3] = 255;
          }
          //down-right
          if (
            point.y < height - 1 &&
            point.x < width - 1 &&
            data.data[((point.y + 1) * width + point.x + 1) * 4 + 3] !== 255
          ) {
            new_frontier.push({ x: point.x + 1, y: point.y + 1 });
            data.data[((point.y + 1) * width + point.x + 1) * 4] = r;
            data.data[((point.y + 1) * width + point.x + 1) * 4 + 1] = g;
            data.data[((point.y + 1) * width + point.x + 1) * 4 + 2] = b;
            data.data[((point.y + 1) * width + point.x + 1) * 4 + 3] = 255;
          }
        }

        frontier = new_frontier;
      }
    }
    //remove white gaps
    for (let i = 0; i < data.data.length; i += 4) {
      if (
        !data.data[i] &&
        !data.data[i + 1] &&
        !data.data[i + 2] &&
        !data.data[i + 3]
      ) {
        data.data[i + 3] = 255;
      }
    }
    //update screen
    this.context.putImageData(data, 0, 0);
  }

  find_edges() {
    const data = this.context.getImageData(
      0,
      0,
      this.canvas.width,
      this.canvas.height,
    );
    let edges = {};
    for (let i = 0; i < data.data.length; i += 4) {
      if (
        data.data[i] === 0 &&
        data.data[i + 1] === 0 &&
        data.data[i + 2] === 0 &&
        data.data[i + 3] === 255
      ) {
        data.data[i] = data.data[i + 1] = data.data[i + 2] = 255;
        this.context.putImageData(data, 0, 0);
      }
    }
  }
}
