import { useEffect, useState } from 'react';
import type { SyntheticEvent } from 'react';
import { createVehicle, deleteVehicle, getVehicles } from '../api/vehicles';
import ErrorMessage from '../components/ErrorMessage';
import Loading from '../components/Loading';
import type { FuelType, Vehicle } from '../types/api';
import { formatNumber } from '../utils/formatters';

const fuelLabels: Record<FuelType, string> = {
  gasoline: 'Gasolina',
  ethanol: 'Etanol',
  diesel: 'Diesel',
  flex: 'Flex',
};

export default function VehiclesPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [name, setName] = useState('');
  const [fuelType, setFuelType] = useState<FuelType>('flex');
  const [consumption, setConsumption] = useState('12');
  const [active, setActive] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function fetchVehicles() {
      try {
        const data = await getVehicles();

        if (!cancelled) {
          setVehicles(data);
          setError('');
        }
      } catch {
        if (!cancelled) {
          setError('Não foi possível carregar os veículos.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void fetchVehicles();

    return () => {
      cancelled = true;
    };
  }, []);

  async function load() {
    try {
      const data = await getVehicles();
      setVehicles(data);
      setError('');
    } catch {
      setError('Não foi possível carregar os veículos.');
    } finally {
      setLoading(false);
    }
  }

  async function handleRefresh() {
    setLoading(true);
    setError('');
    await load();
  }

  async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');

    const value = Number(consumption);

    if (!Number.isFinite(value) || value < 1 || value > 30) {
      setError('O consumo deve estar entre 1 e 30 km/L.');
      return;
    }

    setSaving(true);

    try {
      await createVehicle({
        name: name.trim(),
        fuel_type: fuelType,
        consumption_km_per_liter: value,
        active,
      });

      setName('');
      setFuelType('flex');
      setConsumption('12');
      setActive(true);

      setLoading(true);
      await load();
    } catch (err: unknown) {
      const axiosError = err as {
        response?: { data?: Record<string, unknown> };
      };

      const details = axiosError.response?.data;

      setError(
        details
          ? Object.entries(details)
              .map(([key, value]) => `${key}: ${String(value)}`)
              .join(' | ')
          : 'Não foi possível cadastrar o veículo.',
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: number) {
    if (!window.confirm('Deseja excluir este veículo?')) {
      return;
    }

    try {
      await deleteVehicle(id);

      setVehicles((current) => current.filter((vehicle) => vehicle.id !== id));
      setError('');
    } catch {
      setError('Não foi possível excluir o veículo.');
    }
  }

  return (
    <section>
      <div className="page-heading">
        <div>
          <p className="eyebrow">GARAGEM</p>
          <h1>Veículos</h1>
          <p>Cadastre os veículos usados nas simulações.</p>
        </div>
      </div>

      <form className="panel vehicle-form" onSubmit={handleSubmit}>
        <div className="form-grid">
          <label>
            Nome do veículo
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Ex.: Toyota Corolla"
              maxLength={150}
              minLength={2}
              required
            />
          </label>

          <label>
            Combustível
            <select
              value={fuelType}
              onChange={(event) => setFuelType(event.target.value as FuelType)}
            >
              {Object.entries(fuelLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>

          <label>
            Consumo (km/L)
            <input
              type="number"
              value={consumption}
              onChange={(event) => setConsumption(event.target.value)}
              min="1"
              max="30"
              step="0.01"
              required
            />
          </label>

          <label className="checkbox-field">
            <input
              type="checkbox"
              checked={active}
              onChange={(event) => setActive(event.target.checked)}
            />
            Veículo ativo
          </label>
        </div>

        {error && <ErrorMessage message={error} />}

        <button
          className="button button-primary"
          disabled={saving}
          type="submit"
        >
          {saving ? 'Salvando...' : 'Cadastrar veículo'}
        </button>
      </form>

      <div className="page-heading">
        <h2>Veículos cadastrados</h2>

        <button
          className="button button-secondary"
          onClick={() => void handleRefresh()}
          disabled={loading}
          type="button"
        >
          {loading ? 'Atualizando...' : 'Atualizar'}
        </button>
      </div>

      {loading ? (
        <Loading />
      ) : vehicles.length === 0 ? (
        <div className="panel empty-state">Nenhum veículo cadastrado.</div>
      ) : (
        <div className="panel table-container">
          <table>
            <thead>
              <tr>
                <th>Veículo</th>
                <th>Combustível</th>
                <th>Consumo</th>
                <th>Status</th>
                <th>Ação</th>
              </tr>
            </thead>

            <tbody>
              {vehicles.map((vehicle) => (
                <tr key={vehicle.id}>
                  <td>{vehicle.name}</td>
                  <td>{fuelLabels[vehicle.fuel_type]}</td>
                  <td>{formatNumber(vehicle.consumption_km_per_liter)} km/L</td>
                  <td>{vehicle.active ? 'Ativo' : 'Inativo'}</td>
                  <td>
                    <button
                      className="button button-danger"
                      onClick={() => void handleDelete(vehicle.id)}
                      type="button"
                    >
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
