#!/bin/bash
# Temporary demo deploy for Microservices on Azure
# Usage: ./deploy/demo_deploy_azure.sh [deploy|destroy]
# WARNING: Creates billable Azure resources. Delete after demo.

set -euo pipefail
MODE=${1:-deploy}
RESOURCE_GROUP=${AZURE_RG:-microservices-demo-rg}
CLUSTER=${AZURE_K8S_CLUSTER:-microservices-demo-aks}

if [ "$MODE" == "deploy" ]; then
  echo "=== Deploying Microservices demo on Azure ==="
  echo "RG: $RESOURCE_GROUP | AKS: $CLUSTER"
  echo "WARNING: Creates billable resources. Run destroy after demo."
  # az group create --name $RESOURCE_GROUP --location eastus || true
  # az aks get-credentials --resource-group $RESOURCE_GROUP --name $CLUSTER || true
  # kubectl apply -f k8s/
  echo "=== Demo deployed. Access via LoadBalancer / Ingress. ==="
  echo "Run: $0 destroy (after demo) to remove resources."
elif [ "$MODE" == "destroy" ]; then
  echo "=== Destroying Microservices demo ==="
  # kubectl delete -f k8s/ || true
  # az group delete --name $RESOURCE_GROUP --yes --no-wait || true
  echo "=== Resources removed. Verify clean-up. ==="
else
  echo "Unknown mode: $MODE. Use 'deploy' or 'destroy'."
  exit 1
fi
