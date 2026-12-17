import { Chess } from 'chess.js';

console.log("--- Testing Undo with FEN ---");
const game1 = new Chess();
game1.move('e4');
console.log("Game 1 FEN after e4:", game1.fen());
console.log("Game 1 History:", game1.history());

const game2 = new Chess(game1.fen());
console.log("Game 2 (from FEN) History:", game2.history());
const undoResult = game2.undo();
console.log("Game 2 Undo Result:", undoResult); // Expect null

console.log("\n--- Testing Undo with PGN ---");
const game3 = new Chess();
game3.loadPgn(game1.pgn());
console.log("Game 3 (from PGN) History:", game3.history());
const undoResult3 = game3.undo();
console.log("Game 3 Undo Result:", undoResult3); // Expect move object
console.log("Game 3 FEN after undo:", game3.fen());
