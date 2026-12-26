# platform-engineering

Génère une Internal Developer Platform complète pour une application microservices Next.js / Express

## Vue d'ensemble

- Propriétaire : `user:development/guest`
- Fournisseur Git : `github` (`platform-engineering/platform-engineering`)
- CI/CD : `github-actions`
- Environnement : `dev`
- Namespace Kubernetes : `platform-engineering-dev`
- Registre Harbor : `harbor.local/platform-engineering`

## Catalogue Backstage et TechDocs

Le fichier `catalog-info.yaml` (à la racine du dépôt) est enregistré automatiquement dans Backstage par `catalog:register` après la création du dépôt. Chaque entité porte l'annotation `backstage.io/techdocs-ref` pointant vers la racine du dépôt (`url:https://github.com/platform-engineering/platform-engineering/tree/main`), ce qui publie cette documentation dans l'onglet **Docs** de chaque entité.

| Entité | Type | TechDocs / source |
| --- | --- | --- |
| `system:default/platform-engineering` | System | `url:.../tree/main` |
| `component:default/platform-engineering-frontend` | Component (Next.js, namespace `platform-engineering-dev`) | `url:.../tree/main` |
| `component:default/platform-engineering-backend` | Component (Express, namespace `platform-engineering-dev`) | `url:.../tree/main` |
| `api:default/platform-engineering-api` | API (OpenAPI 3.0 : `/`, `/health`, `/ready`) | `url:.../tree/main` |
| `resource:default/platform-engineering-harbor` | Resource (docker-registry) | `url:.../tree/main` |
| `resource:default/platform-engineering-vault` | Resource (vault-secrets) | `url:.../tree/main` |

Voir [architecture.md](architecture.md) pour le détail des flux et [usage.md](usage.md) pour le guide d'exploitation de la plateforme.
