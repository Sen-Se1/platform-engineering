# Automatisation Ansible — platform-engineering

Structure standard pour déployer le cluster **K3S (3 nœuds : 1 master + 2 workers)**
et les outils de la plateforme (ArgoCD, Jenkins, Harbor, Prometheus, Grafana, Vault, SonarQube).

## Arborescence

```text
ansible/
├── ansible.cfg                    # config : inventaire, roles_path, callback par défaut
├── requirements.yml               # collections Galaxy (kubernetes.core, community.general, ...)
├── site.yaml                      # playbook principal (rôles branchés en T3.5)
├── inventories/
│   ├── hosts.ini                  # inventaire 3 nœuds : [masters], [workers], [k3s_cluster]
│   └── hosts.local.ini.example    # modèle de surcharge locale (IP/SSH)
├── group_vars/
│   ├── all.yaml                   # variables communes (alignées sur platform-config.yaml)
│   ├── k3s_cluster.yaml           # réseau K3S, URL API, namespaces plateforme
│   ├── masters.yaml               # variables des masters
│   ├── workers.yaml               # variables des workers
│   └── secrets.yaml.example       # modèle de secrets chiffrés ansible-vault
├── host_vars/                     # surcharges par nœud
├── playbooks/                     # playbooks complémentaires (T3.5)
├── templates/                     # templates Jinja2 partagés (.j2)
└── roles/                         # common, k3s, argocd, jenkins, harbor,
                                   # prometheus, grafana, vault, sonarqube
```

## Inventaire K3S (3 nœuds)

| Groupe | Nœuds | Rôle |
| --- | --- | --- |
| `masters` | `k3s-master-1` (`192.168.56.10`) | serveur K3S, API `:6443` |
| `workers` | `k3s-worker-1` (`192.168.56.11`), `k3s-worker-2` (`192.168.56.12`) | agents K3S |
| `k3s_cluster` (alias `k3s`) | `masters` + `workers` | cible des playbooks |

Adapter les IP/SSH dans `inventories/hosts.local.ini` (ignoré par git) et lancer avec
`ansible-playbook -i inventories/hosts.local.ini site.yaml`.

## Conventions de variables

- **Préfixe par domaine** : `app_*`, `k3s_*`, `harbor_*`, `vault_*`, `argocd_*`, `jenkins_*`,
  `prometheus_*`, `grafana_*`, `sonarqube_*`.
- **Source de vérité** : `platform-config.yaml` → `group_vars/all.yaml` (namespace,
  images Harbor, chemins Vault, clés SonarQube, UID Grafana).
- **Surcharges** : `host_vars/<nœud>.yaml` > `group_vars/<groupe>.yaml` > `group_vars/all.yaml`
  > `roles/<rôle>/defaults/main.yml`.
- **Secrets (jamais en clair)** :
  - `ansible-vault create ansible/group_vars/secrets.yaml` (modèle `secrets.yaml.example`),
    mot de passe via `ANSIBLE_VAULT_PASSWORD_FILE` ou `--ask-vault-pass` ;
  - ou variables d'environnement : `ANSIBLE_USER`, `ANSIBLE_SSH_KEY`, `K3S_NODE_TOKEN`,
    `HARBOR_ADMIN_PASSWORD`, `VAULT_ROOT_TOKEN`, `SONARQUBE_ADMIN_PASSWORD`,
    `GRAFANA_ADMIN_PASSWORD`, `JENKINS_ADMIN_PASSWORD`, `SLACK_WEBHOOK_URL`.
  - Le dépôt ignore `.vault_pass`, `group_vars/secrets.yaml` et `inventories/hosts.local.ini`.

## Prérequis

Sur le poste de contrôle (contrôleur Ansible) :

- **Python** ≥ 3.10 et **Ansible** ≥ 2.15 (`pip install ansible kubernetes`)
- **kubectl** et **Helm** ≥ 3.12 installés et présents dans le `PATH`
- Collections Galaxy : `ansible-galaxy install -r requirements.yml`
- Accès SSH (clé ou mot de passe) vers les 3 nœuds K3S (`masters` + `workers`)
- Droits `sudo` sans mot de passe (ou `--ask-become-pass`) sur les nœuds cibles

## Tags disponibles

| Tag | Portée |
| --- | --- |
| `config` | Rendu local des templates Jinja2 uniquement |
| `check` | Vérification de connectivité (`ping`) sur `k3s_cluster` |
| `common` | Prérequis OS, sysctl, containerd |
| `k3s` (`k3s_server`, `k3s_agent`, `k3s_verify`) | Cluster K3S (master, workers, vérification `kubectl`) |
| `platform` / `tools` | Tous les outils plateforme Helm |
| `observability` | `prometheus` + `grafana` |
| `argocd`, `jenkins`, `harbor`, `prometheus`, `grafana`, `vault`, `sonarqube` | Exécution ciblée d'un outil |

## Commandes

```bash
cd ansible
ansible-galaxy install -r requirements.yml
ansible-inventory -i inventories/hosts.ini --graph

# Rendu des configs Jinja2 seul (sans cluster)
ansible-playbook -i inventories/hosts.ini site.yaml --tags config

# Dry-run complet
ansible-playbook -i inventories/hosts.ini site.yaml --check

# Déploiement complet de la plateforme (K3S + outils)
ansible-playbook -i inventories/hosts.ini site.yaml --ask-vault-pass

# Exécution ciblée par tag
ansible-playbook -i inventories/hosts.ini site.yaml --tags k3s
ansible-playbook -i inventories/hosts.ini site.yaml --tags observability
ansible-playbook -i inventories/hosts.ini site.yaml --tags argocd,harbor

# Playbooks modulaires
ansible-playbook -i inventories/hosts.ini playbooks/k3s.yaml
ansible-playbook -i inventories/hosts.ini playbooks/platform.yaml
```
