# Observabilité et GitOps — platform-engineering

## 1. Observabilité (`observability/`)

- **Prometheus** : `ServiceMonitor` (`observability/prometheus/servicemonitor.yaml`) scrape l'endpoint `/metrics` toutes les `15s` dans `platform-engineering-dev`.
  - Le microservice backend expose `/health`, `/ready` et `/metrics` (format Prometheus texte).
- **Grafana** : datasource automatique (`observability/grafana/datasource-prometheus.yaml`) et dashboard applicatif `platform-engineering-dev-overview` provisionné par ConfigMap (`grafana_dashboard: "1"`).
- **OpenTelemetry** : collecteur configuré par `observability/opentelemetry/otel-collector-config.yaml` (OTLP gRPC `:4317` / HTTP `:4318`) avec propagation W3C `traceparent` entre `frontend` et `backend`.

## 2. GitOps avec ArgoCD (`gitops/`)

Applications ArgoCD générées :
- `gitops/apps/frontend-app.yaml` → `platform-engineering-frontend-dev` (`charts/frontend`, `values.yaml` + `values-dev.yaml`).
- `gitops/apps/backend-app.yaml` → `platform-engineering-backend-dev` (`charts/backend`, `values.yaml` + `values-dev.yaml`).

Stratégie de synchronisation :
- `automated.prune: true`
- `automated.selfHeal: true`
- `CreateNamespace=true`

## 3. Notifications Slack

- **CI/CD** : notifications envoyées vers `#platform-notifications` via `SLACK_WEBHOOK_URL`.
- **ArgoCD** : ConfigMap `gitops/environments/argocd-notifications-cm.yaml` abonnée à `on-sync-succeeded`, `on-sync-failed` et `on-health-degraded`.

```bash
kubectl apply -f gitops/environments/argocd-notifications-cm.yaml
kubectl apply -f gitops/apps/
```

