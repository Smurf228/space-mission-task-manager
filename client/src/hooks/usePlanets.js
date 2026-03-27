import { useState, useEffect, useCallback } from 'react';
import { planetsApi } from '../api/missions';

export default function usePlanets() {
  const [planets, setPlanets] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPlanets = useCallback(async () => {
    try {
      const data = await planetsApi.getAll();
      setPlanets(data);
    } catch (err) {
      console.error('Failed to fetch planets:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPlanets();
  }, [fetchPlanets]);

  const createPlanet = async (data) => {
    const planet = await planetsApi.create(data);
    await fetchPlanets();
    return planet;
  };

  const updatePlanet = async (id, data) => {
    const planet = await planetsApi.update(id, data);
    await fetchPlanets();
    return planet;
  };

  const deletePlanet = async (id) => {
    await planetsApi.delete(id);
    await fetchPlanets();
  };

  return {
    planets,
    loading,
    createPlanet,
    updatePlanet,
    deletePlanet,
    refetch: fetchPlanets,
  };
}
