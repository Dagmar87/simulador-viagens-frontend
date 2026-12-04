import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getSimulations } from '../api/simulations';
import { getVehicles } from '../api/vehicles';
import ErrorMessage from '../components/ErrorMessage';
import Loading from '../components/Loading';
import StatCard from '../components/StatCard';
import type { TripSimulation, Vehicle } from '../types/api';
import { formatCurrency, formatNumber } from '../utils/formatters';

export default function DashboardPage() {
  const [simulations, setSimulations] = useState<TripSimulation[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function fetchData() {
      try {
        const [simulationData, vehicleData] = await Promise.all([
          getSimulations(),
          getVehicles(),
        ]);

        if (!cancelled) {
          setSimulations(simulationData);
          setVehicles(vehicleData);
          setError('');
        }
      } catch {
        if (!cancelled) {
          setError(
            'Não foi possível carregar o painel. Verifique o backend e tente novamente.',
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void fetchData();

    return () => {
      cancelled = true;
    };
  }, []);

  async function load() {
    try {
      const [simulationData, vehicleData] = await Promise.all([
        getSimulations(),
        getVehicles(),
      ]);

      setSimulations(simulationData);
      setVehicles(vehicleData);
      setError('');
    } catch {
      setError(
        'Não foi possível carregar o painel. Verifique o backend e tente novamente.',
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleRefresh() {
    setLoading(true);
    setError('');
    await load();
  }

  const totalCost = simulations.reduce(
    (total, item) => total + Number(item.total_cost ?? 0),
    0,
  );

  const totalDistance = simulations.reduce(
    (total, item) => total + Number(item.distance_km ?? 0),
    0,
  );

  return (
    <section>
      <div className="page-heading">
        <div>
          <p className="eyebrow">RESUMO</p>
          <h1>Visão geral</h1>
          <p>Gerencie seus veículos e planeje viagens pelo Brasil.</p>
        </div>

        <Link to="/simular" className="button button-primary">
          + Nova simulação
        </Link>
      </div>

      {error && (
        <ErrorMessage message={error} onRetry={() => void handleRefresh()} />
      )}

      {loading ? (
        <Loading />
      ) : (
        <>
          <div className="stats-grid">
            <StatCard
              label="Simulações"
              value={String(simulations.length)}
              description="Registros no backend"
            />

            <StatCard
              label="Veículos"
              value={String(vehicles.length)}
              description={`${vehicles.filter((vehicle) => vehicle.active).length} ativos`}
            />

            <StatCard
              label="Distância acumulada"
              value={`${formatNumber(totalDistance)} km`}
              description="Soma das simulações"
            />

            <StatCard
              label="Custo acumulado"
              value={formatCurrency(totalCost)}
              description="Soma dos custos estimados"
            />
          </div>

          <div className="panel welcome-panel">
            <div>
              <p className="eyebrow">COMECE AGORA</p>
              <h2>Prepare sua próxima viagem</h2>
              <p>
                Cadastre um veículo, informe origem e destino e receba uma
                estimativa de distância, combustível e custo.
              </p>
            </div>

            <Link to="/simular" className="button button-primary">
              Simular viagem
            </Link>
          </div>

          <div className="panel">
            <div className="section-heading">
              <div>
                <h2>Últimas simulações</h2>
                <p>Registros mais recentes recebidos da API.</p>
              </div>

              <Link to="/historico">Ver histórico</Link>
            </div>

            {simulations.length === 0 ? (
              <p>Nenhuma simulação foi registrada ainda.</p>
            ) : (
              <ul className="recent-list">
                {simulations.slice(0, 5).map((item) => (
                  <li key={item.id}>
                    <div>
                      <strong>
                        {item.origin} → {item.destination}
                      </strong>
                      <small>{formatNumber(item.distance_km)} km</small>
                    </div>

                    <strong>{formatCurrency(item.total_cost)}</strong>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}
    </section>
  );
}
