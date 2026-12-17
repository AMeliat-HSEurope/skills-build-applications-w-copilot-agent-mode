import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';

type Standing = { rank: number; teamName: string; totalPoints: number };
type LeaderboardResponse = { leaderboard: Standing[] };

export default function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState<Standing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getJson<LeaderboardResponse>('/api/leaderboard')
      .then((response) => setLeaderboard(response.leaderboard))
      .catch((cause: unknown) => setError(cause instanceof Error ? cause.message : 'Unable to load leaderboard.'))
      .finally(() => setLoading(false));
  }, []);

  return <section><h2>Leaderboard</h2>
    {loading && <p role="status">Loading leaderboard...</p>}
    {error && <p role="alert">Unable to load leaderboard: {error}</p>}
    {!loading && !error && leaderboard.length === 0 && <p>No leaderboard scores yet.</p>}
    {!loading && !error && leaderboard.length > 0 && <ol>
      {leaderboard.map((standing) => <li key={standing.teamName}>{standing.teamName}: {standing.totalPoints} points</li>)}
    </ol>}
  </section>;
}
