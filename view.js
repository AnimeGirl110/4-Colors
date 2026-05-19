export default class View {
  constructor(model) {
    console.log("   Initializing View.");
    this.model = model;
    this.canvas = document.getElementById("canvas");
    this.context = this.canvas.getContext("2d");
    onresize = this.resize.bind(this);
    this.resize();
  }

  resize() {
    console.log("   Resizing canvas.");
    this.canvas.width = innerWidth;
    this.canvas.height = innerHeight;
    this.context.drawImage(
      this.model.canvas,
      0,
      0,
      this.canvas.width,
      this.canvas.height,
    );
    this.model.graph.drawVertices(this.context, this.canvas.width, this.canvas.height);
  }
}
