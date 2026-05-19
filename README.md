# 🚀 Build Scalable Backend with Kubernetes

A scalable backend system deployed using Kubernetes with High Availability, Auto Scaling, MongoDB Replica Set, Ingress, and Dockerized services.

---

# 📌 Project Overview

This project demonstrates how to build and deploy a scalable backend API using Kubernetes on a cloud provider such as AWS or GCP.

The system includes:

- CRUD REST API
- Dockerized application
- Kubernetes Deployment
- MongoDB Replica Set
- Horizontal Pod Autoscaler (HPA)
- Kubernetes Service & Ingress
- High Availability setup
- Auto-scaling based on CPU usage

---

# 🏗️ Architecture

## System Components

- Backend API (Node.js / Express)
- MongoDB Replica Set (3 Nodes)
- Docker
- Kubernetes Cluster
- Ingress Controller
- HPA (Horizontal Pod Autoscaler)

---

# ⚙️ Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | Backend Runtime |
| Express.js | REST API Framework |
| MongoDB | Database |
| Docker | Containerization |
| Kubernetes | Container Orchestration |
| HPA | Auto Scaling |
| Ingress | External Access |
| AWS / GCP | Cloud Provider |

---

# 📂 Project Structure

```bash
project/
│
├── app/
│   ├── server.js
│   ├── routes/
│   ├── controllers/
│   ├── models/
│   └── package.json
│
├── Dockerfile
│
├── k8s/
│   ├── deployment.yaml
│   ├── service.yaml
│   ├── ingress.yaml
│   ├── hpa.yaml
│   ├── mongo-statefulset.yaml
│   ├── mongo-service.yaml
│   └── pvc.yaml
│
└── README.md
