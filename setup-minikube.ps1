$ErrorActionPreference = "Continue"

minikube status
if ($LASTEXITCODE -ne 0) {
    minikube start
}

minikube addons enable ingress

kubectl apply -f https://storage.googleapis.com/tekton-releases/pipeline/latest/release.yaml
kubectl create namespace argocd --dry-run=client -o yaml | kubectl apply -f -
kubectl apply -n argocd -f https://raw.githubusercontent.com/argoproj/argo-cd/stable/manifests/install.yaml

openssl req -x509 -nodes -days 365 -newkey rsa:2048 -keyout $env:TEMP\tls.key -out $env:TEMP\tls.crt -subj "/CN=flux-temps.local/O=DevSecOps"
kubectl create secret tls flux-temps-tls --key "$env:TEMP\tls.key" --cert "$env:TEMP\tls.crt" --dry-run=client -o yaml | kubectl apply -f -

kubectl apply -f tekton/kaniko-task.yaml
kubectl apply -f tekton/pipeline.yaml

kubectl apply -f argocd/application.yaml

kubectl apply -f k8s/backend-db-configmap.yaml
kubectl apply -f k8s/frontend-deployment.yaml
kubectl apply -f k8s/frontend-service.yaml
kubectl apply -f k8s/backend-deployment.yaml
kubectl apply -f k8s/backend-service.yaml
kubectl apply -f k8s/ingress.yaml
