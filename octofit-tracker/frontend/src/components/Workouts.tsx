import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';

type WorkoutSuggestion = { _id: string; title: string; focus: string; minutes: number; difficulty: string; reason: string };
type SuggestionsResponse = { suggestions: WorkoutSuggestion[] };
const userEmail = 'mona@example.com';

export default function Workouts() {
  const [suggestions, setSuggestions] = useState<WorkoutSuggestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getJson<SuggestionsResponse>(`/api/workouts/suggestions/${encodeURIComponent(userEmail)}`)
      .then((response) => setSuggestions(response.suggestions))
      .catch((cause: unknown) => setError(cause instanceof Error ? cause.message : 'Unable to load workout suggestions.'))
      .finally(() => setLoading(false));
  }, []);

  return <section><h2>Workout suggestions</h2>
    {loading && <p role="status">Loading workout suggestions...</p>}
    {error && <p role="alert">Unable to load workout suggestions: {error}</p>}
    {!loading && !error && suggestions.length === 0 && <p>No workout suggestions yet.</p>}
    {!loading && !error && suggestions.length > 0 && <ul>
      {suggestions.map((workout) => <li key={workout._id}>
        <strong>{workout.title}</strong> — {workout.focus}, {workout.minutes} minutes ({workout.difficulty}). {workout.reason}
      </li>)}
    </ul>}
  </section>;
}
