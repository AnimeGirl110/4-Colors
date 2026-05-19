export default class Outline {
  constructor(radius, centerX, centerY, deviation, num_points) {
    console.log("Initializing outline.");
    this.radius = radius;
    this.center = {
      x: centerX,
      y: centerY,
    };
    this.deviation = deviation;
    this.num_points = num_points;
    this.points = [];
    this.midpoints = [];

    let angle_step = (Math.PI * 2) / this.num_points;
    for (let i = 0; i < this.num_points; ++i) {
      let angle = angle_step * i;
      let circle_x =
        Math.cos(angle) * this.radius -
        this.deviation +
        Math.random() * this.deviation * 2;
      let circle_y =
        Math.sin(angle) * this.radius -
        this.deviation +
        Math.random() * this.deviation * 2;
      this.points.push({
        x: circle_x + this.center.x,
        y: circle_y + this.center.y,
      });
    }
    for (let i = 0; i < this.num_points; ++i) {
      const p1 = this.points[i];
      const p2 = this.points[(i + 1) % this.num_points];
      this.midpoints.push({ x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 });
    }
  }

  draw(canvas, context) {
    context.lineWidth = 3;
    context.beginPath();
    // Start at the midpoint between last and first point
    context.moveTo(
      this.midpoints[this.num_points - 1].x * canvas.width,
      this.midpoints[this.num_points - 1].y * canvas.height,
    );

    for (let i = 0; i < this.num_points; ++i) {
      context.quadraticCurveTo(
        this.points[i].x * canvas.width,
        this.points[i].y * canvas.height,
        this.midpoints[i].x * canvas.width,
        this.midpoints[i].y * canvas.height,
      );
    }
    context.closePath();
    context.stroke();
  }
}

//DRAWING
//     context.beginPath();
//     context.moveTo(points[0].x, points[0].y);
//     for (let i = 0; i < NUM_POINTS; ++i) {
//       const p1 = points[i];
//       const p2 = points[(i + 1) % NUM_POINTS];

// //use midpoint

//         const cp1x = p1.x + (Math.random() - 0.5) * 50;
//       const cp1y = p1.y + (Math.random() - 0.5) * 50;

//       const cp2x = p2.x + (Math.random() - 0.5) * 50;
//       const cp2y = p2.y + (Math.random() - 0.5) * 50;

//       context.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, p2.x, p2.y);
//     }
//     context.closePath();
//     context.stroke();

//   context.beginPath();
//   context.moveTo(50, 150);
//   context.bezierCurveTo(100, 20, 200, 80, 250, 150);
//   context.bezierCurveTo(300, 180, 400, 250, 450, 150);
//   context.stroke();
