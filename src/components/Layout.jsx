import React from 'react';
import PropTypes from 'prop-types';

const Layout = ({ children }) => {
    return (
        <div className="app-container">
            <header className="app-header glass-panel">
                <h1 className="app-title text-gradient">Chess Opening Explorer</h1>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                    Powered by Lichess API
                </div>
            </header>
            <main className="main-grid">
                {children}
            </main>
        </div>
    );
};

Layout.propTypes = {
    children: PropTypes.node.isRequired,
};

export default Layout;
