
import Model from "./model.js";
import View from "./view.js";

console.log("Getting App");

export default class App {
  constructor() {
    console.log("Initializing App.");

    this.model = new Model();
    this.view = new View(this.model);

    
  }
}

// TO FIND EDGES
// LOG ALL BORDERS (LAST FRONTIER) AND CHECK IF THERE IS A COLOR SWAP ACROSS THE BORDER(?)
