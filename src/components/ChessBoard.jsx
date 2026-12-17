import React from 'react';
import Chessground from '@bezalel6/react-chessground';
import '@bezalel6/react-chessground/dist/react-chessground.css';
import PropTypes from 'prop-types';

const ChessBoard = ({ position, onMove, dests }) => {
  console.log('ChessBoard rendering, position:', position);

  function handleMove(orig, dest) {
    console.log('handleMove called:', orig, 'to', dest);
    return onMove(orig, dest);
  }

  return (
    <div className="glass-panel" style={{ padding: 'var(--spacing-md)', width: 'fit-content', maxWidth: '100%', margin: '0 auto' }}>
      <Chessground
        fen={position}
        onMove={handleMove}
        orientation="white"
        animation={{ enabled: true, duration: 200 }}
        movable={{
          free: false,
          color: 'both',
          dests: dests,
          showDests: true
        }}
      />
    </div>
  );
};

ChessBoard.propTypes = {
  position: PropTypes.string.isRequired,
  onMove: PropTypes.func.isRequired,
  dests: PropTypes.object,
};

export default ChessBoard;
