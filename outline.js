export default class Outline {
  constructor(radius, centerX, centerY) {
    console.log("Initializing outline.");
    this.radius = radius;
    this.center = {
      x: centerX,
      y: centerY,
    };
  }

  draw(canvas, context) {
    const points = [];
    const NUM_POINTS = 400;
    let radius = 250;
    let deviation = 50;
    let center = {
      x: canvas.width / 2,
      y: canvas.height / 2,
    };
    for (let i = 0; i < NUM_POINTS; ++i) {
      let angle = (i / NUM_POINTS) * Math.PI * 2;
      let circle_x =
        Math.cos(angle) * radius - deviation + Math.random() * deviation * 2;
      let circle_y =
        Math.sin(angle) * radius - deviation + Math.random() * deviation * 2;
      points.push({ x: circle_x + center.x, y: circle_y + center.y });
    }

    context.beginPath();
    let first_mid = {
      x: (points[0].x + points[NUM_POINTS - 1].x) / 2,
      y: (points[0].y + points[NUM_POINTS - 1].y) / 2,
    };
    context.moveTo(first_mid.x, first_mid.y);

    for (let i = 0; i < NUM_POINTS; ++i) {
      const p1 = points[i];
      const p2 = points[(i + 1) % NUM_POINTS];
      let mid = {
        x: (p1.x + p2.x) / 2,
        y: (p1.y + p2.y) / 2,
      };
      context.quadraticCurveTo(p1.x, p1.y, mid.x, mid.y);
    }
    context.closePath();
    context.stroke();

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
  }
}
