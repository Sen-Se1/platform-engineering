# Sécurité, Vault et SonarQube — platform-engineering

## 1. Contrôles shift-left (`security/`)

| Outil | Périmètre | Configuration | Rapport CI |
| --- | --- | --- | --- |
| **GitGuardian** | Détection de secrets | `security/ggshield.yaml` | Logs CI |
| **Snyk** | Dépendances npm | `security/.snyk` | `snyk-report.json` |
| **Trivy** | Filesystem & images Harbor | `security/trivy.yaml` | `trivy-fs-report.json`, `trivy-image-*.json` |
| **Checkov** | IaC (Helm, Ansible, Kubernetes) | `security/checkov.yaml` | `checkov-report.sarif` |

Les règles de blocage / promotion (`DEV`, `STAGING`, `PROD`) sont détaillées dans `security/SECURITY-GATES.md`.

## 2. Gestion des secrets avec HashiCorp Vault

Structure KV v2 :

- `secret/data/platform/platform-engineering/dev/frontend`
- `secret/data/platform/platform-engineering/dev/backend`
- `secret/data/platform/platform-engineering/dev/ci`

Politique ACL : `platform-engineering-dev-policy` (rôle Kubernetes Auth : `platform-engineering-dev`).
Activation automatique via Ansible : `vault_configure_api: true` (`ansible/roles/vault/tasks/configure.yml`).

## 3. Qualité du code avec SonarQube

- Configuration racine : `sonar-project.properties` (`sonar.qualitygate.wait=true`, timeout `300s`).
- Clés de projet : `platform-engineering-frontend` et `platform-engineering-backend`.
- Provisionnement automatique via Ansible : `sonarqube_configure_api: true` (`ansible/roles/sonarqube/tasks/configure.yml`).

