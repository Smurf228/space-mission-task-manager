import { useState } from 'react';
import Layout from './components/Layout/Layout';
import MissionList from './components/Missions/MissionList';
import MissionForm from './components/Missions/MissionForm';
import MissionFilters from './components/Missions/MissionFilters';
import MissionStats from './components/Stats/MissionStats';
import PlanetManager from './components/Planets/PlanetManager';
import Modal from './components/UI/Modal';
import Button from './components/UI/Button';
import useMissions from './hooks/useMissions';
import usePlanets from './hooks/usePlanets';
import { IoAdd, IoSettingsSharp } from 'react-icons/io5';
import './styles/global.css';

export default function App() {
  const {
    missions, stats, loading, filters, setFilters,
    createMission, updateMission, updateStatus, deleteMission,
  } = useMissions();

  const { planets, createPlanet, updatePlanet, deletePlanet } = usePlanets();

  const [showForm, setShowForm] = useState(false);
  const [editMission, setEditMission] = useState(null);
  const [showPlanets, setShowPlanets] = useState(false);

  const handleCreate = async (data) => {
    await createMission(data);
    setShowForm(false);
  };

  const handleUpdate = async (data) => {
    await updateMission(editMission.id, data);
    setEditMission(null);
    setShowForm(false);
  };

  const handleEdit = (mission) => {
    setEditMission(mission);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditMission(null);
  };

  const handleDelete = async (id) => {
    await deleteMission(id);
  };

  return (
    <Layout stats={stats}>
      <div className="app-toolbar">
        <Button variant="primary" onClick={() => { setEditMission(null); setShowForm(true); }}>
          <IoAdd /> New Mission
        </Button>
        <Button variant="secondary" onClick={() => setShowPlanets(!showPlanets)}>
          <IoSettingsSharp /> Planets
        </Button>
      </div>

      {showPlanets && (
        <PlanetManager
          planets={planets}
          onCreate={createPlanet}
          onUpdate={updatePlanet}
          onDelete={deletePlanet}
        />
      )}

      <MissionStats stats={stats} />
      <MissionFilters filters={filters} planets={planets} onChange={setFilters} />

      {loading ? (
        <div className="app-loading">
          <span className="app-loading__icon">🚀</span>
          <p>Loading missions...</p>
        </div>
      ) : (
        <MissionList
          missions={missions}
          onStatusChange={updateStatus}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}

      <Modal
        isOpen={showForm}
        onClose={handleCloseForm}
        title={editMission ? '✏️ Edit Mission' : '🚀 New Mission'}
      >
        <MissionForm
          planets={planets}
          onSubmit={editMission ? handleUpdate : handleCreate}
          onCancel={handleCloseForm}
          editMission={editMission}
        />
      </Modal>
    </Layout>
  );
}
