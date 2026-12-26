# Gestion des secrets (HashiCorp Vault) — platform-engineering

## 1. Arborescence des secrets (KV v2)

```text
secret/data/platform/platform-engineering/
├── dev/
│   ├── frontend     # NEXT_PUBLIC_*, API keys frontend
│   ├── backend      # DB_URL, JWT_SECRET, API keys backend
│   └── ci           # HARBOR_*, SONAR_TOKEN, SLACK_WEBHOOK_URL
├── staging/
│   ├── frontend
│   ├── backend
│   └── ci
└── prod/
    ├── frontend
    ├── backend
    └── ci
```

## 2. Politique ACL & Auth Kubernetes

- **Policy** : `platform-engineering-dev-policy` (template `ansible/roles/vault/templates/policy.hcl.j2`).
- **Rôle Kubernetes Auth** : `platform-engineering-dev` lié au namespace `platform-engineering-dev`.

## 3. Intégration CI/CD & Kubernetes

- **CI/CD** : les pipelines (GitHub Actions, GitLab CI, Jenkins) utilisent `VAULT_ADDR` et `VAULT_TOKEN` pour lire `secret/data/platform/platform-engineering/dev/*` à l’exécution.
- **Kubernetes** : consommation via **Vault Agent Injector** (annotations pod) ou **External Secrets Operator** référencé dans `charts/{frontend,backend}/values.yaml` via `envFrom`.

