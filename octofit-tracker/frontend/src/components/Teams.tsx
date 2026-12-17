import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';

type Team = { _id: string; name: string; mascot: string; members: string[] };
type TeamsResponse = { teams: Team[] };

export default function Teams() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getJson<TeamsResponse>('/api/teams')
      .then((response) => setTeams(response.teams))
      .catch((cause: unknown) => setError(cause instanceof Error ? cause.message : 'Unable to load teams.'))
      .finally(() => setLoading(false));
  }, []);

  return <section><h2>Teams</h2>
    {loading && <p role="status">Loading teams...</p>}
    {error && <p role="alert">Unable to load teams: {error}</p>}
    {!loading && !error && teams.length === 0 && <p>No teams yet.</p>}
    {!loading && !error && teams.length > 0 && <ul>
      {teams.map((team) => <li key={team._id}>{team.name} ({team.mascot}) — {team.members.length} members</li>)}
    </ul>}
  </section>;
}
