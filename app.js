import Outline from "./outline.js";

console.log("Getting App");

export default class App {
  constructor() {
    console.log("Initializing App.");
    this.canvas = document.getElementById("canvas");
    this.context = this.canvas.getContext("2d");
    this.outline = new Outline(.1, 0.5, 0.5);
    onresize = this.resize.bind(this);
    this.resize();
  }

  resize() {
    this.canvas.width = innerWidth;
    this.canvas.height = innerHeight;
    this.draw();
  }

  draw() {
    this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.outline.draw(this.canvas, this.context);
  }
}
