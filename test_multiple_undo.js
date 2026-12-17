import { Chess } from 'chess.js';

console.log("--- Testing Multiple Undos ---");

// 1. Start Game
let game = new Chess();
console.log("Start FEN:", game.fen());

// 2. Move e4
game.move('e4');
console.log("After e4 FEN:", game.fen());
console.log("History:", game.history());

// 3. Move c5
game.move('c5');
console.log("After c5 FEN:", game.fen());
console.log("History:", game.history());

// 4. Undo 1 (c5)
console.log("\n--- Undo 1 ---");
let gameCopy1 = new Chess();
gameCopy1.loadPgn(game.pgn());
const undo1 = gameCopy1.undo();
console.log("Undo 1 result:", undo1); // Expect c5
console.log("After Undo 1 FEN:", gameCopy1.fen());
console.log("History:", gameCopy1.history());

// Update 'game' state like React would
game = gameCopy1;

// 5. Undo 2 (e4)
console.log("\n--- Undo 2 ---");
let gameCopy2 = new Chess();
// Check what PGN looks like before loading
console.log("Current PGN:", game.pgn());
gameCopy2.loadPgn(game.pgn());
const undo2 = gameCopy2.undo();
console.log("Undo 2 result:", undo2); // Expect e4
console.log("After Undo 2 FEN:", gameCopy2.fen());
console.log("History:", gameCopy2.history());

if (undo2 && undo2.san === 'e4') {
    console.log("\nSUCCESS: Multiple undos worked.");
} else {
    console.log("\nFAILURE: Second undo failed.");
}
