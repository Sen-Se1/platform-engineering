# Architecture — platform-engineering

## Flux de bout en bout

```text
Formulaire Backstage (platform-engineering-template)
        │
        ▼
Dépôt github : platform-engineering/platform-engineering
        │  (apps/, ansible/, charts/, ci/, gitops/, observability/, security/, docs/)
        ├──▶ CI/CD (GitHub Actions | GitLab CI | Jenkins)
        │        ├─ lint + tests unitaires
        │        ├─ SonarQube (quality gate)
        │        ├─ Snyk / Trivy / Checkov / GitGuardian
        │        ├─ build Docker → push Harbor (harbor.local/platform-engineering)
        │        └─ mise à jour GitOps (gitops/)
        │
        ▼
ArgoCD (sync auto) ──▶ K3S 3 nœuds (k3s-platform)
                            ├─ charts/frontend + charts/backend (Helm)
                            ├─ secrets depuis Vault
                            └─ métriques → Prometheus → Grafana
                               traces → OpenTelemetry
Notifications Slack → #platform-notifications
```

## Conventions appliquées

Les noms de ressources sont dérivés de `appName` et `environment` ; la référence complète se trouve dans
`platform-config.yaml` et dans `CONVENTIONS.md` du template.

| Ressource | Valeur |
| --- | --- |
| Namespace | `platform-engineering-dev` |
| Image frontend | `harbor.local/platform-engineering/platform-engineering-frontend:1.0.0` |
| Image backend | `harbor.local/platform-engineering/platform-engineering-backend:1.0.0` |
| Secrets Vault | `secret/data/platform/platform-engineering/dev/{frontend,backend}` |
| Dashboard Grafana | `platform-engineering-dev-overview` |

Voir aussi :
- [Utilisation de la plateforme](usage.md)
- [Sécurité, Vault et SonarQube](security.md)
- [Observabilité et GitOps](observability-gitops.md)
