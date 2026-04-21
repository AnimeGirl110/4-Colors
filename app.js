import Outline from "./outline.js";

console.log("Getting App");

export default class App {
  constructor() {
    console.log("Initializing App.");
    this.canvas = document.getElementById("canvas");
    this.context = this.canvas.getContext("2d");
    this.outlines = [];
    for (let i = 0; i < 12; ++i) {
      let r = Math.random();
      this.outlines.push(
        new Outline(r, Math.random(), Math.random(), 0.2 * r, 20),
      );
    }
    onresize = this.resize.bind(this);
    this.resize();
  }

  resize() {
    this.canvas.width = innerWidth;
    this.canvas.height = innerHeight;
    this.draw();
    this.test();
  }

  draw() {
    this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    for (let outline of this.outlines) {
      outline.draw(this.canvas, this.context);
    }
  }

  //TODO: potentially turn all alpha to 255 to remove antialiasing
  //fix antialiasing
  test() {
    console.log("test");
    const data = this.context.getImageData(
      0,
      0,
      this.canvas.width,
      this.canvas.height,
    );
    const width = data.width;
    const height = data.height;
    // if (data.data[(frontier.y * width + frontier.x) * 4] > 0) {
    //   console.log("Hit border");
    //   return;
    // }
    for (let i = 3; i < data.data.length; i += 4) {
      if (data.data[i] > 0) {
        // data.data[i - 3] = 0;
        // data.data[i - 2] = 0;
        // data.data[i - 1] = 0;
        data.data[i] = 255;
      }
    }

    for (let k = 3; k < data.data.length; k += 4) {
      if (data.data[k] > 0) continue;
      const r = Math.floor(256 * Math.random());
      const g = Math.floor(256 * Math.random());
      const b = Math.floor(256 * Math.random());
      // const r = 100;
      // const g = 100;
      // const b = 100;
      let y = Math.floor(k / width / 4);
      let x = ((k - 3) / 4) % width;
      let frontier = [{ x, y }];
      while (frontier.length) {
        const new_frontier = [];
        for (let point of frontier) {
          if (
            point.y > 0 &&
            data.data[((point.y - 1) * width + point.x) * 4 + 3] == 0
          ) {
            new_frontier.push({ x: point.x, y: point.y - 1 });
            //red channel and alpha
            data.data[((point.y - 1) * width + point.x) * 4] = r;
            data.data[((point.y - 1) * width + point.x) * 4 + 1] = g;
            data.data[((point.y - 1) * width + point.x) * 4 + 2] = b;
            data.data[((point.y - 1) * width + point.x) * 4 + 3] = 255;
          }
          if (
            point.y < height - 1 &&
            data.data[((point.y + 1) * width + point.x) * 4 + 3] == 0
          ) {
            new_frontier.push({ x: point.x, y: point.y + 1 });
            //red channel and alpha
            data.data[((point.y - 1) * width + point.x) * 4] = r;
            data.data[((point.y - 1) * width + point.x) * 4 + 1] = g;
            data.data[((point.y - 1) * width + point.x) * 4 + 2] = b;
            data.data[((point.y + 1) * width + point.x) * 4 + 3] = 255;
          }
          if (
            point.x > 0 &&
            data.data[(point.y * width + point.x - 1) * 4 + 3] == 0
          ) {
            new_frontier.push({ x: point.x - 1, y: point.y });
            //red channel and alpha
            data.data[((point.y - 1) * width + point.x) * 4] = r;
            data.data[((point.y - 1) * width + point.x) * 4 + 1] = g;
            data.data[((point.y - 1) * width + point.x) * 4 + 2] = b;
            data.data[(point.y * width + point.x - 1) * 4 + 3] = 255;
          }
          if (
            point.x < width - 1 &&
            data.data[(point.y * width + point.x + 1) * 4 + 3] == 0
          ) {
            new_frontier.push({ x: point.x + 1, y: point.y });
            //red channel and alpha
            data.data[((point.y - 1) * width + point.x) * 4] = r;
            data.data[((point.y - 1) * width + point.x) * 4 + 1] = g;
            data.data[((point.y - 1) * width + point.x) * 4 + 2] = b;
            data.data[(point.y * width + point.x + 1) * 4 + 3] = 255;
          }
        }
        frontier = new_frontier;
      }
    }

    this.context.putImageData(data, 0, 0);
  }
}
