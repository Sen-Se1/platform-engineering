# Utilisation de la plateforme — platform-engineering

Guide d'exploitation du dépôt généré pour `platform-engineering` (environnement `dev`).

## 1. Configuration centrale

Toutes les conventions de nommage sont dans `platform-config.yaml` :

| Clé | Valeur |
| --- | --- |
| `kubernetes.namespace` | `platform-engineering-dev` |
| `harbor.project` | `platform-engineering` |
| `harbor.images.frontend` | `harbor.local/platform-engineering/platform-engineering-frontend:1.0.0` |
| `harbor.images.backend` | `harbor.local/platform-engineering/platform-engineering-backend:1.0.0` |
| `vault.pathPrefix` | `secret/data/platform/platform-engineering/dev` |
| `sonar.projectKeys` | `platform-engineering-frontend`, `platform-engineering-backend` |
| `observability.grafana.dashboardUid` | `platform-engineering-dev-overview` |

## 2. Installation de la plateforme (Ansible)

```bash
cd ansible
ansible-galaxy install -r requirements.yml

# Rendu des configurations Jinja2 seul (sans cluster)
ansible-playbook -i inventories/hosts.ini site.yaml --tags config

# Déploiement complet (cluster K3S 3 nœuds + 7 outils plateforme)
ansible-playbook -i inventories/hosts.ini site.yaml --ask-vault-pass

# Playbooks modulaires / exécution ciblée
ansible-playbook -i inventories/hosts.ini playbooks/k3s.yaml
ansible-playbook -i inventories/hosts.ini playbooks/platform.yaml --tags argocd,harbor
```

Rôles disponibles : `common`, `k3s` (3 nœuds), `argocd`, `jenkins`, `harbor`, `prometheus`, `grafana`, `vault`, `sonarqube`.

## 3. Personnaliser le déploiement (Helm)

Les charts `charts/frontend` et `charts/backend` exposent dans `values.yaml` (surchargé par `values-dev.yaml`, `values-staging.yaml`, `values-prod.yaml`) :
- `image.repository` / `image.tag` (issues de Harbor) ;
- `replicaCount` (défaut : `1`) ;
- `env` / `envFrom` (variables d'environnement et références ConfigMap/Secret) ;
- `service`, `ingress` (`platform-engineering.localhost`), `resources`, probes (`/api/health` frontend, `/health` backend).

```bash
helm lint charts/frontend charts/backend
helm template platform-engineering-frontend charts/frontend -f charts/frontend/values.yaml -f charts/frontend/values-dev.yaml
helm template platform-engineering-backend charts/backend -f charts/backend/values.yaml -f charts/backend/values-dev.yaml
```

## 4. Pipelines CI/CD

Les trois pipelines sont générés dans `ci/` :
- `ci/github/ci-cd.yml` (GitHub Actions) ;
- `ci/gitlab/.gitlab-ci.yml` (GitLab CI/CD) ;
- `ci/jenkins/Jenkinsfile` (Jenkins).

Plateforme principale sélectionnée : `github-actions`.
Étapes standardisées : lint → tests unitaires → SonarQube (Quality Gate) → Snyk / Trivy / Checkov / GitGuardian → build production → push Harbor → mise à jour GitOps (`charts/*/values-dev.yaml`) → notification Slack (`#platform-notifications`).

Voir [security.md](security.md) pour les seuils et secrets, et [observability-gitops.md](observability-gitops.md) pour la synchronisation ArgoCD et la supervision.

## 5. Vérification finale

```bash
kubectl get applications -n argocd
kubectl -n platform-engineering-dev get pods,svc,ingress
curl -I http://platform-engineering.localhost
```

Vérifier dans Backstage que `system:default/platform-engineering`, `component:default/platform-engineering-frontend`, `component:default/platform-engineering-backend`, `api:default/platform-engineering-api` et les deux `Resource` sont bien enregistrés, et que la présente TechDocs est publiée.
