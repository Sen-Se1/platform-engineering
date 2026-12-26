# Templates Jinja2 partagés (Ansible)

Les templates propres à un rôle sont rangés dans `roles/<role>/templates/`.
Ce dossier accueille les templates communs utilisés par plusieurs rôles
(ex. configuration SSH, kubeconfig, fichiers d'environnement).

Conventions :
- extension `.j2` ;
- variables préfixées par domaine (`k3s_*`, `harbor_*`, `vault_*`, ...) et issues de
  `platform-config.yaml` via `group_vars/all.yaml` ;
- aucun secret en clair : utiliser `vault_*` depuis `group_vars/secrets.yaml` (ansible-vault)
  ou `lookup('env', '...')`.
