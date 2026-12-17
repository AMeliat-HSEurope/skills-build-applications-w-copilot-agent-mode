import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';

type Activity = { _id: string; type: string; minutes: number; points: number };
type ActivitiesResponse = { activities: Activity[] };

export default function Activities() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getJson<ActivitiesResponse>('/api/activities')
      .then((response) => setActivities(response.activities))
      .catch((cause: unknown) => setError(cause instanceof Error ? cause.message : 'Unable to load activities.'))
      .finally(() => setLoading(false));
  }, []);

  return <section><h2>Activities</h2>
    {loading && <p role="status">Loading activities...</p>}
    {error && <p role="alert">Unable to load activities: {error}</p>}
    {!loading && !error && activities.length === 0 && <p>No activities yet.</p>}
    {!loading && !error && activities.length > 0 && <ul>
      {activities.map((activity) => <li key={activity._id}>{activity.type}: {activity.minutes} minutes, {activity.points} points</li>)}
    </ul>}
  </section>;
}
