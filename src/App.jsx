import React, { useState, useEffect, useCallback } from 'react';
import { Chess } from 'chess.js';
import Layout from './components/Layout';
import ChessBoard from './components/ChessBoard';
import ExplorerPanel from './components/ExplorerPanel';
import { fetchOpeningStats } from './api/lichess';

function App() {
  const [game, setGame] = useState(new Chess());
  const [position, setPosition] = useState(new Chess().fen());
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [dests, setDests] = useState(new Map());

  const toDests = (chess) => {
    const dests = new Map();
    chess.moves({ verbose: true }).forEach((move) => {
      if (!dests.has(move.from)) dests.set(move.from, []);
      dests.get(move.from).push(move.to);
    });
    return dests;
  };

  const updateStats = useCallback(async (fen) => {
    setIsLoading(true);
    try {
      const data = await fetchOpeningStats(fen);
      setStats(data);
    } catch (error) {
      console.error("Failed to fetch stats", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    updateStats(game.fen());
    setDests(toDests(game));
  }, []); // Initial fetch

  function syncGameState(nextGame) {
    const newFen = nextGame.fen();
    setGame(nextGame);
    setPosition(newFen);
    setDests(toDests(nextGame));
    updateStats(newFen);
  }

  function makeMove(move) {
    console.log('makeMove called with:', move);
    try {
      const gameCopy = new Chess();
      gameCopy.loadPgn(game.pgn());
      const result = gameCopy.move(move);
      console.log('Move result:', result);

      if (result) {
        console.log('New position:', gameCopy.fen());
        syncGameState(gameCopy);
        return true;
      }
    } catch (e) {
      console.error('Move error:', e);
      return false;
    }
    return false;
  }

  function onBoardMove(source, target) {
    console.log('onBoardMove called:', source, 'to', target);
    const result = makeMove({
      from: source,
      to: target,
      promotion: 'q', // always promote to queen for simplicity
    });
    console.log('onBoardMove result:', result);
    return result;
  }

  function onExplorerMove(san) {
    console.log('Explorer move clicked:', san);
    makeMove(san);
  }

  function undoMove() {
    try {
      const gameCopy = new Chess();
      gameCopy.loadPgn(game.pgn());
      const move = gameCopy.undo();
      if (move) {
        syncGameState(gameCopy);
        return true;
      }
    } catch (e) {
      console.error('Undo error:', e);
      return false;
    }
    return false;
  }

  function resetBoard() {
    syncGameState(new Chess());
  }

  const getMoveTotal = (move) => move.white + move.draws + move.black;
  const hasMoves = Boolean(!isLoading && stats && stats.moves && stats.moves.length > 0);
  const canReset = game.history().length > 0;

  function playTopMove() {
    if (!hasMoves) {
      console.log('No moves available to play');
      return;
    }

    const topMove = stats.moves.reduce((best, move) =>
      getMoveTotal(move) > getMoveTotal(best) ? move : best
    );

    console.log('Playing top move:', topMove.san);
    makeMove(topMove.san);
  }

  function playRandomMove() {
    if (!hasMoves) {
      console.log('No moves available to play');
      return;
    }

    // Calculate total games for each move
    const movesWithTotals = stats.moves.map(move => ({
      san: move.san,
      total: getMoveTotal(move)
    }));

    // Calculate total games across all moves
    const totalGames = movesWithTotals.reduce((sum, move) => sum + move.total, 0);

    // Generate random number between 0 and totalGames
    const random = Math.random() * totalGames;

    // Select move based on weighted probability
    let cumulative = 0;
    for (const move of movesWithTotals) {
      cumulative += move.total;
      if (random <= cumulative) {
        console.log('Playing random move:', move.san, `(${((move.total / totalGames) * 100).toFixed(1)}% probability)`);
        makeMove(move.san);
        return;
      }
    }

    // Fallback (should never reach here)
    makeMove(movesWithTotals[0].san);
  }

  return (
    <Layout>
      <div>
        <ChessBoard
          position={position}
          onMove={onBoardMove}
          dests={dests}
        />
        <div className="board-controls">
          <button
            onClick={playTopMove}
            disabled={!hasMoves}
            className="control-btn control-btn-primary play-top-btn"
          >
            Play Top Move
          </button>
          <button
            onClick={playRandomMove}
            disabled={!hasMoves}
            className="control-btn control-btn-primary play-random-btn"
          >
            ▶ Play Random Move
          </button>
          <button
            onClick={resetBoard}
            disabled={!canReset}
            className="control-btn control-btn-secondary reset-btn"
          >
            Reset
          </button>
        </div>
      </div>
      <ExplorerPanel
        stats={stats}
        onMoveClick={onExplorerMove}
        onUndoClick={undoMove}
        isLoading={isLoading}
        showUndo={canReset}
      />
    </Layout>
  );
}

export default App;
