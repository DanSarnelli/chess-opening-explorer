import React, { useState } from 'react';
import PropTypes from 'prop-types';

const ExplorerPanel = ({ stats, onMoveClick, onUndoClick, isLoading, showUndo }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const totalGames = (move) => move.white + move.draws + move.black;

    return (
        <div className="glass-panel panel-container">
            {isLoading ? (
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', color: 'var(--text-secondary)' }}>
                    Loading opening data...
                </div>
            ) : (
                <>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: isExpanded ? '1rem' : 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <button
                                onClick={() => setIsExpanded(!isExpanded)}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer',
                                    color: 'var(--text-primary)',
                                    fontSize: '1.2rem',
                                    padding: '0 5px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    transition: 'transform 0.2s',
                                    transform: isExpanded ? 'rotate(0deg)' : 'rotate(-90deg)'
                                }}
                                title={isExpanded ? "Collapse" : "Expand"}
                            >
                                ▼
                            </button>
                            <h2 style={{ margin: 0 }}>Opening Explorer</h2>
                        </div>
                        {showUndo && (
                            <button
                                onClick={onUndoClick}
                                style={{
                                    padding: '0.5rem 1rem',
                                    backgroundColor: 'var(--surface-hover)',
                                    border: '1px solid var(--border-color)',
                                    borderRadius: 'var(--radius-md)',
                                    color: 'var(--text-primary)',
                                    cursor: 'pointer',
                                    fontSize: '0.9rem',
                                    transition: 'all 0.2s ease'
                                }}
                                onMouseOver={(e) => e.target.style.backgroundColor = 'var(--surface-active)'}
                                onMouseOut={(e) => e.target.style.backgroundColor = 'var(--surface-hover)'}
                            >
                                Undo Move
                            </button>
                        )}
                    </div>

                    {isExpanded && (
                        <>
                            <div style={{ marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                {stats && stats.opening ? (
                                    <div>
                                        <strong style={{ color: 'var(--text-primary)' }}>{stats.opening.eco}</strong> {stats.opening.name}
                                    </div>
                                ) : (
                                    <div>Starting Position</div>
                                )}
                            </div>

                            {(!stats || !stats.moves || stats.moves.length === 0) ? (
                                <div style={{ color: 'var(--text-secondary)' }}>No moves found for this position.</div>
                            ) : (
                                <table className="stats-table">
                                    <thead>
                                        <tr>
                                            <th>Move</th>
                                            <th>Games</th>
                                            <th>Percent</th>
                                            <th>Win Rate (W/D/B)</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {stats.moves.map((move) => {
                                            const total = totalGames(move);
                                            const positionTotalGames = stats.moves.reduce((acc, m) => acc + totalGames(m), 0);
                                            const movePct = positionTotalGames > 0 ? (total / positionTotalGames) * 100 : 0;
                                            const whitePct = (move.white / total) * 100;
                                            const drawPct = (move.draws / total) * 100;
                                            const blackPct = (move.black / total) * 100;

                                            return (
                                                <tr key={move.san} className="stats-row" onClick={() => onMoveClick(move.san)} style={{ cursor: 'pointer' }}>
                                                    <td>
                                                        <button className="move-btn">{move.san}</button>
                                                    </td>
                                                    <td style={{ color: 'var(--text-secondary)' }}>{total.toLocaleString()}</td>
                                                    <td style={{ color: 'var(--text-secondary)' }}>{movePct.toFixed(1)}%</td>
                                                    <td>
                                                        <div className="bar-container">
                                                            <div className="bar-segment" style={{ width: `${whitePct}%`, backgroundColor: '#e2e8f0' }} title={`White: ${whitePct.toFixed(1)}%`} />
                                                            <div className="bar-segment" style={{ width: `${drawPct}%`, backgroundColor: '#64748b' }} title={`Draw: ${drawPct.toFixed(1)}%`} />
                                                            <div className="bar-segment" style={{ width: `${blackPct}%`, backgroundColor: '#0f172a' }} title={`Black: ${blackPct.toFixed(1)}%`} />
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            )}
                        </>
                    )}
                </>
            )}
        </div>
    );
};

ExplorerPanel.propTypes = {
    stats: PropTypes.object,
    onMoveClick: PropTypes.func.isRequired,
    onUndoClick: PropTypes.func.isRequired,
    isLoading: PropTypes.bool,
    showUndo: PropTypes.bool,
};

export default ExplorerPanel;
