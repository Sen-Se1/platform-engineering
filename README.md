# platform-engineering

Génère une Internal Developer Platform complète pour une application microservices Next.js / Express

Application microservices générée par le template Backstage **Platform Engineering**.

## Composants

| Composant | Technologie | Dossier | Chart Helm |
| --- | --- | --- | --- |
| `platform-engineering-frontend` | Next.js | `apps/frontend` | `charts/frontend` |
| `platform-engineering-backend` | Express | `apps/backend` | `charts/backend` |

## Plateforme

- **Git** : github (`platform-engineering/platform-engineering`)
- **CI/CD principal** : github-actions (pipelines GitHub Actions, GitLab CI et Jenkins générés)
- **Registre** : Harbor `harbor.local/platform-engineering`
- **Secrets** : Vault `secret/data/platform/platform-engineering/dev`
- **Cluster** : K3S `k3s-platform` (3 nœuds), namespace `platform-engineering-dev`
- **Déploiement** : ArgoCD (GitOps depuis `gitops/`)
- **Notifications** : #platform-notifications
- **Documentation** : TechDocs (`mkdocs.yml`, `docs/`)

## Démarrage local

### Frontend (Next.js)
```bash
cd apps/frontend
cp .env.example .env.local
npm install
npm run dev   # http://localhost:3000 (health: /api/health)
```

### Backend (Express)
```bash
cd apps/backend
cp .env.example .env
npm install
npm run dev   # http://localhost:4000 (health: /health, ready: /ready)
```

## Configuration centrale

Toutes les conventions de nommage sont regroupées dans [`platform-config.yaml`](platform-config.yaml).
Modifier ce fichier + les `values.yaml` pour personnaliser images, réplicas et variables d'environnement.

## Arborescence

```text
apps/
  frontend/      # Next.js (App Router) + health /api/health + .env.example
  backend/       # Express + /health + /ready + .env.example
ansible/         # installation/configuration K3S et outils plateforme
charts/          # charts Helm frontend et backend
ci/              # GitHub Actions, GitLab CI/CD, Jenkinsfile
gitops/          # Applications ArgoCD et values par environnement
observability/   # Prometheus, Grafana, OpenTelemetry
security/        # Snyk, Trivy, Checkov, GitGuardian
scripts/         # scripts d'exploitation
docs/            # documentation technique (TechDocs)
```

> Les sections `T2` à `T13` sont complétées au fil des tâches de l'activité.
