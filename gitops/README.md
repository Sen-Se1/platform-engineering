# GitOps (ArgoCD + K3S) — platform-engineering

## Structure

- `gitops/apps/frontend-app.yaml` : Application ArgoCD pour `charts/frontend` (`values.yaml` + `values-dev.yaml`).
- `gitops/apps/backend-app.yaml` : Application ArgoCD pour `charts/backend` (`values.yaml` + `values-dev.yaml`).
- `gitops/environments/argocd-notifications-cm.yaml` : notifications Slack ArgoCD (succès, échec, dégradé).

## Déploiement & vérification sur K3S

```bash
kubectl apply -f gitops/environments/argocd-notifications-cm.yaml
kubectl apply -f gitops/apps/

kubectl get applications -n argocd
kubectl get pods,svc,ingress -n platform-engineering-dev
```

## Stratégie de synchronisation

- `automated.prune: true` : supprime les ressources retirées de Git.
- `automated.selfHeal: true` : corrige toute dérive manuelle sur le cluster.
- `CreateNamespace=true` : crée automatiquement `platform-engineering-dev`.

