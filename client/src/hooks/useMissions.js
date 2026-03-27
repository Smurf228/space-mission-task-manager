import { useState, useEffect, useCallback } from 'react';
import { missionsApi, statsApi } from '../api/missions';

export default function useMissions() {
  const [missions, setMissions] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ status: null, priority: null, planetId: null, sort: 'newest' });

  const fetchMissions = useCallback(async () => {
    setLoading(true);
    try {
      const [data, statsData] = await Promise.all([
        missionsApi.getAll(filters),
        statsApi.get(),
      ]);
      setMissions(data);
      setStats(statsData);
    } catch (err) {
      console.error('Failed to fetch missions:', err);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchMissions();
  }, [fetchMissions]);

  const createMission = async (data) => {
    const mission = await missionsApi.create(data);
    await fetchMissions();
    return mission;
  };

  const updateMission = async (id, data) => {
    const mission = await missionsApi.update(id, data);
    await fetchMissions();
    return mission;
  };

  const updateStatus = async (id, status) => {
    const mission = await missionsApi.updateStatus(id, status);
    await fetchMissions();
    return mission;
  };

  const deleteMission = async (id) => {
    await missionsApi.delete(id);
    await fetchMissions();
  };

  return {
    missions,
    stats,
    loading,
    filters,
    setFilters,
    createMission,
    updateMission,
    updateStatus,
    deleteMission,
  };
}
