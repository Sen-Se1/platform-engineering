# Standardisation CI/CD — platform-engineering

Les trois pipelines générés partagent exactement les mêmes **6 étapes** et conventions :

| Étape | GitHub Actions (`ci/github/ci-cd.yml`) | GitLab CI (`ci/gitlab/.gitlab-ci.yml`) | Jenkins (`ci/jenkins/Jenkinsfile`) |
| --- | --- | --- | --- |
| 1. Qualité | `lint-and-test` (frontend/backend) | `quality` (`lint_test_*`) | `Quality (Lint / Test / Build)` |
| 2. Analyse code | `sonarqube` | `sonar` (`sonarqube_scan`) | `SonarQube Analysis` |
| 3. Sécurité | `security-scans` (GitGuardian, Trivy, Checkov, Snyk) | `security` (Trivy, Checkov, GitGuardian, Snyk) | `Security Scans` (Trivy, Checkov) |
| 4. Build & Push | `build-and-push` (Harbor + Trivy image) | `build` (`build_push_images` → Harbor) | `Build & Push Images (Harbor)` |
| 5. Déploiement GitOps | `deploy-gitops` (bump `values-*.yaml`) | `deploy` (`deploy_gitops`) | `Trigger GitOps (ArgoCD)` |
| 6. Notification | `notify-slack` | `notify` (`notify_slack`) | `post { always }` (Slack) |

## Chaîne de connexion

`Git (github.com/platform-engineering/platform-engineering)`
→ **CI/CD** (déclenché sur `push`/`PR`)
→ **Harbor** (`harbor.local/platform-engineering/*:<sha>`)
→ **GitOps** (commit automatique du tag dans `charts/*/values-dev.yaml`)
→ **ArgoCD / K3S** (synchronisation automatique du namespace `platform-engineering-dev`).

## Artefacts publiés automatiquement

- **Images Docker** : `frontend` et `backend` poussées vers Harbor avec tag `<git-sha>` et `latest`.
- **Rapports qualité & tests** : `coverage/`, `test-results/`.
- **Rapports sécurité** : `trivy-fs-report.json`, `trivy-image-*.json`, `checkov-report.sarif`, `snyk-report.json`.
- **Manifests GitOps** : mise à jour automatique des fichiers `charts/{frontend,backend}/values-dev.yaml`.

