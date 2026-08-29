# Implementation Plan - DevSecOps Minikube Architecture

Setup a complete DevSecOps workflow for Minikube covering Docker containerization, Tekton CI (rootless Kaniko builds), ArgoCD GitOps CD, and Kubernetes NGINX Ingress HTTPS runtime.

> [!IMPORTANT]
> All configuration files, Dockerfiles, YAML manifests, and scripts MUST NOT contain any comments as per strict user requirements.

## Proposed Changes

### Structure & Dockerfiles (Phase 1)
- `frontend/Dockerfile`: Multi-stage build for Next.js/React frontend app without comments.
- `backend/Dockerfile`: Lightweight container for json-server backend without comments.
- `backend/db.json`: Initial JSON database for json-server without comments.
- `backend/package.json`: Dependency config for json-server without comments.

### Tekton CI (Phase 2)
- `tekton/kaniko-task.yaml`: Tekton Task using Kaniko (`gcr.io/kaniko-project/executor`) for unprivileged container image building without comments.
- `tekton/pipeline.yaml`: Tekton Pipeline executing frontend build task first, then backend build task sequentially without comments.
- `tekton/pipelinerun.yaml`: Tekton PipelineRun manifest binding workspace and parameters without comments.
- `tekton/docker-secret.yaml`: Secret template for Docker Hub registry authentication without comments.

### ArgoCD CD (Phase 3)
- `argocd/application.yaml`: ArgoCD Application manifest pointing to `k8s/*.yaml` in Git, configured with `automated.selfHeal: true` and `automated.prune: true` without comments.

### Kubernetes Runtime & Ingress (Phase 4)
- `k8s/frontend-deployment.yaml`: Deployment for frontend with `replicas: 4` (high availability) without comments.
- `k8s/frontend-service.yaml`: ClusterIP service for frontend without comments.
- `k8s/backend-deployment.yaml`: Deployment for backend with `replicas: 1` without comments.
- `k8s/backend-service.yaml`: ClusterIP service for backend without comments.
- `k8s/backend-db-configmap.yaml`: ConfigMap carrying backend JSON data without comments.
- `k8s/ingress.yaml`: NGINX Ingress routing `/` to frontend 4 pods and `/api` to backend pod, configured for HTTPS with TLS secret without comments.
- `k8s/tls-secret.yaml`: Secret template for TLS certificate without comments.

### Scripts & Automation
- `setup-minikube.sh`: Bash script to set up Minikube, ingress addon, Tekton, ArgoCD, secrets, and apply all manifests without comments.
- `setup-minikube.ps1`: PowerShell script for Windows users to do the same setup without comments.

## Verification Plan

### Automated / Syntax Verification
- Validate all YAML files syntax using PowerShell/kubectl dry-run checks if available.
- Verify zero comments in all created files via pattern search.

### Minikube Deployment Verification
- Execute `kubectl get pods -n default` to verify 4 frontend pods and 1 backend pod running.
- Execute `kubectl get ingress` to verify NGINX ingress and TLS host configuration.
- Execute `kubectl get pipelineRun` to check Tekton pipeline status.
- Execute `kubectl get app -n argocd` to check ArgoCD application sync status.
