# Observabilité — platform-engineering

Stack déployée sur K3S via Ansible/Helm : **Prometheus**, **Grafana** et **OpenTelemetry Collector**.

## 1. Métriques (Prometheus + Grafana)

- **Scraping** : `observability/prometheus/servicemonitor.yaml` collecte les endpoints `/metrics` de `frontend` et `backend` toutes les `15s` dans le namespace `platform-engineering-dev`.
- **Datasource Grafana** : `observability/grafana/datasource-prometheus.yaml` (provisionnée automatiquement).
- **Dashboard applicatif** : provisionné par `ansible/roles/grafana/templates/dashboard-overview.json.j2` (ConfigMap labellisée `grafana_dashboard: "1"`).

## 2. Traces distribuées (OpenTelemetry)

- **Collector endpoint** : `http://otel-collector.observability.svc.cluster.local:4317` (gRPC) / `:4318` (HTTP).
- **Frontend (Next.js)** : exporter les traces avec `OTEL_SERVICE_NAME=platform-engineering-frontend` et `OTEL_EXPORTER_OTLP_ENDPOINT`.
- **Backend (Express)** : exporter les traces avec `OTEL_SERVICE_NAME=platform-engineering-backend` et `OTEL_EXPORTER_OTLP_ENDPOINT`.
- **Propagation de contexte** : en-tête standard W3C `traceparent` propagé entre Next.js et Express pour corréler les latences bout en bout.

## 3. Analyse de performance

1. Ouvrir Grafana → Dashboard `platform-engineering-dev-overview`.
2. Suivre les métriques clés : latence p95/p99, taux d’erreur HTTP 5xx, CPU/mémoire des pods.
3. Utiliser les traces OTLP pour identifier les appels lents entre `frontend` et `backend`.

