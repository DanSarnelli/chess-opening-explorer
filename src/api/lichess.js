import axios from 'axios';

const API_BASE_URL = 'https://explorer.lichess.ovh/lichess';

/**
 * Fetches opening statistics from the Lichess Explorer API.
 * @param {string} fen - The FEN string of the current board position.
 * @param {string} variant - The chess variant (default: 'standard').
 * @param {string} speeds - Comma-separated list of game speeds (default: 'blitz,rapid,classical').
 * @param {string} ratings - Comma-separated list of rating groups (default: '2000,2200,2500').
 * @returns {Promise<Object>} - The API response data.
 */
export const fetchOpeningStats = async (fen, variant = 'standard', source = 'masters', speeds = 'blitz,rapid,classical', ratings = '2000,2200,2500') => {
  const baseURL = source === 'masters'
    ? 'https://explorer.lichess.ovh/masters'
    : 'https://explorer.lichess.ovh/lichess';

  const params = {
    fen,
    variant,
    topGames: 0, // We only need stats and moves for now
    recentGames: 0,
  };

  if (source === 'lichess') {
    params.speeds = speeds;
    params.ratings = ratings;
  }

  try {
    const response = await axios.get(baseURL, {
      params,
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching opening stats:', error);
    throw error;
  }
};
