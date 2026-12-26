# Quality & Security Gates — platform-engineering

Ce document définit les contrôles **shift-left**, les rapports publiés en CI et les règles de blocage / promotion avant déploiement GitOps.

## 1. Qualité de base (6.1)

| Contrôle | Frontend (`apps/frontend`) | Backend (`apps/backend`) | Bloquante |
| --- | --- | --- | --- |
| Lint | `npm run lint` | `npm run lint` | Oui |
| Tests unitaires | `npm test` | `npm test` | Oui |
| Build production | `npm run build` | `npm run build` | Oui |

## 2. Scans sécurité (6.2)

| Outil | Périmètre | Fichier de config | Rapport CI |
| --- | --- | --- | --- |
| **GitGuardian** (`ggshield`) | Détection de secrets dans le dépôt | `security/ggshield.yaml` | Log CI |
| **Snyk** | Dépendances npm (`frontend`, `backend`) | `security/.snyk` | `snyk-report.json` |
| **Trivy** | Filesystem + images Docker Harbor | `security/trivy.yaml` | `trivy-fs-report.json`, `trivy-image-*.json` |
| **Checkov** | IaC (Helm, Ansible, Kubernetes) | `security/checkov.yaml` | `checkov-report.sarif` |

## 3. Règles de blocage et de promotion (6.3)

- **DEV** : les scans sont publiés en artefacts ; `CRITICAL` remonté en alerte Slack.
- **STAGING** : blocage si secret détecté par GitGuardian ou si Quality Gate SonarQube en `ERROR`.
- **PROD** :
  - `0` vulnérabilité **CRITICAL** avec correctif disponible (Trivy / Snyk).
  - `0` secret exposé (GitGuardian).
  - Quality Gate **SonarQube** = `PASSED`.
  - Checkov : aucune violation critique de sécurité Kubernetes (root container, privileged).

