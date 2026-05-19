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

# 🖥️ Setup Steps

# 1️⃣ Install Required Tools

## Install Docker

### Ubuntu

```bash
sudo apt update
sudo apt install docker.io -y
```

### Check Docker Version

```bash
docker --version
```

---

## Install kubectl

```bash
curl -LO "https://dl.k8s.io/release/$(curl -L -s \
https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl"
```

```bash
chmod +x kubectl
sudo mv kubectl /usr/local/bin/
```

### Verify Installation

```bash
kubectl version --client
```

---

## Install Minikube

```bash
curl -LO https://storage.googleapis.com/minikube/releases/latest/minikube-linux-amd64
```

```bash
sudo install minikube-linux-amd64 /usr/local/bin/minikube
```

### Start Minikube

```bash
minikube start --driver=docker
```

---

# 2️⃣ Clone Project

```bash
git clone https://github.com/your-username/scalable-backend.git
```

```bash
cd scalable-backend
```

---

# 3️⃣ Install Backend Dependencies

```bash
npm install
```

---

# 4️⃣ Run Backend Locally

```bash
npm start
```

Application runs on:

```bash
http://localhost:3000
```

---

# 5️⃣ Build Docker Image

```bash
docker build -t scalable-backend .
```

---

# 6️⃣ Run Docker Container

```bash
docker run -p 3000:3000 scalable-backend
```

---

# 7️⃣ Push Docker Image to Docker Hub

## Login

```bash
docker login
```

---

## Tag Image

```bash
docker tag scalable-backend YOUR_USERNAME/scalable-backend
```

---

## Push Image

```bash
docker push YOUR_USERNAME/scalable-backend
```

---

# 8️⃣ Kubernetes Setup

## Create Namespace

```bash
kubectl create namespace scalable-app
```

---

## Apply Kubernetes Files

```bash
kubectl apply -f k8s/ -n scalable-app
```

---

## Verify Pods

```bash
kubectl get pods -n scalable-app
```

---

## Verify Services

```bash
kubectl get svc -n scalable-app
```

---

## Verify Ingress

```bash
kubectl get ingress -n scalable-app
```

---

# 9️⃣ Enable Ingress

```bash
minikube addons enable ingress
```

---

# 🔟 Access API

Get Minikube IP:

```bash
minikube ip
```

Access API:

```bash
http://<MINIKUBE-IP>/posts
```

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
```

---

# 🔥 Features

- CRUD REST API
- Dockerized backend
- Kubernetes deployment
- MongoDB Replica Set
- Auto Scaling using HPA
- Load balancing
- High availability
- External API exposure using Ingress
- Failover support

---

# 📦 Backend API

## Create Post

```http
POST /posts
```

Request Body:

```json
{
  "title": "First Post",
  "content": "Hello Kubernetes"
}
```

---

## Get All Posts

```http
GET /posts
```

---

## Get Single Post

```http
GET /posts/:id
```

---

## Update Post

```http
PUT /posts/:id
```

---

## Delete Post

```http
DELETE /posts/:id
```

---

# 🐳 Dockerfile

```dockerfile
FROM node:18

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 3000

CMD ["npm", "start"]
```

---

# ☸️ Kubernetes Deployment

## deployment.yaml

```yaml
apiVersion: apps/v1
kind: Deployment

metadata:
  name: backend-deployment

spec:
  replicas: 1

  selector:
    matchLabels:
      app: backend

  template:
    metadata:
      labels:
        app: backend

    spec:
      containers:
      - name: backend
        image: YOUR_USERNAME/scalable-backend

        ports:
        - containerPort: 3000

        resources:
          requests:
            cpu: "100m"
          limits:
            cpu: "500m"
```

---

# 🌐 Service Configuration

## service.yaml

```yaml
apiVersion: v1
kind: Service

metadata:
  name: backend-service

spec:
  selector:
    app: backend

  ports:
    - protocol: TCP
      port: 80
      targetPort: 3000

  type: ClusterIP
```

---

# 🌍 Ingress Configuration

## ingress.yaml

```yaml
apiVersion: networking.k8s.io/v1
kind: Ingress

metadata:
  name: backend-ingress

spec:
  rules:
  - host: myapp.local

    http:
      paths:
      - path: /
        pathType: Prefix

        backend:
          service:
            name: backend-service
            port:
              number: 80
```

---

# 📈 HPA Configuration

## hpa.yaml

```yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler

metadata:
  name: backend-hpa

spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: backend-deployment

  minReplicas: 1
  maxReplicas: 5

  metrics:
  - type: Resource

    resource:
      name: cpu

      target:
        type: Utilization
        averageUtilization: 70
```

---

# 🍃 MongoDB Replica Set

## mongo-statefulset.yaml

```yaml
apiVersion: apps/v1
kind: StatefulSet

metadata:
  name: mongo

spec:
  serviceName: mongo

  replicas: 3

  selector:
    matchLabels:
      app: mongo

  template:
    metadata:
      labels:
        app: mongo

    spec:
      containers:
      - name: mongo
        image: mongo:6

        ports:
        - containerPort: 27017
```

---

# 💾 MongoDB Service

## mongo-service.yaml

```yaml
apiVersion: v1
kind: Service

metadata:
  name: mongo

spec:
  clusterIP: None

  selector:
    app: mongo

  ports:
  - port: 27017
```

---

# 🔥 Initialize MongoDB Replica Set

Enter Mongo Pod:

```bash
kubectl exec -it mongo-0 -n scalable-app -- mongosh
```

Run:

```javascript
rs.initiate({
  _id: "rs0",
  members: [
    { _id: 0, host: "mongo-0.mongo:27017" },
    { _id: 1, host: "mongo-1.mongo:27017" },
    { _id: 2, host: "mongo-2.mongo:27017" }
  ]
})
```

Check Replica Status:

```javascript
rs.status()
```

---

# 📈 Auto Scaling Test

Run Load Generator:

```bash
kubectl run -i --tty load-generator --rm --image=busybox -- /bin/sh
```

Inside container:

```bash
while true; do wget -q -O- http://backend-service; done
```

---

## Check HPA

```bash
kubectl get hpa
```

Expected:

- CPU usage increases
- Pods scale automatically

---

# 🛡️ High Availability Test

## Delete Backend Pod

```bash
kubectl delete pod <pod-name>
```

Expected:

- Kubernetes recreates pod automatically
- App remains accessible

---

## Delete MongoDB Pod

```bash
kubectl delete pod mongo-0
```

Expected:

- Replica Set keeps data available
- No data loss

---

# ☁️ AWS EKS Deployment

## Create Cluster

```bash
eksctl create cluster --name scalable-cluster
```

---

## Configure kubectl

```bash
aws eks update-kubeconfig --region us-east-1 --name scalable-cluster
```

---

## Deploy Application

```bash
kubectl apply -f k8s/
```

---

# 🔧 Useful Commands

## Get Pods

```bash
kubectl get pods
```

---

## Get Services

```bash
kubectl get svc
```

---

## Get Ingress

```bash
kubectl get ingress
```

---

## Describe HPA

```bash
kubectl describe hpa
```

---

## View Logs

```bash
kubectl logs <pod-name>
```

---

# 📸 Validation Requirements

## ✅ API Accessible via Ingress

The API is publicly accessible.

---

## ✅ Auto Scaling Works

Pods scale automatically under load.

---

## ✅ High Availability

Deleting pods does not stop the system.

---

## ✅ No Data Loss

Persistent storage prevents data loss.

---

# 🎥 Demo Video Must Include

- Architecture explanation
- CRUD operations
- Kubernetes deployment
- Auto scaling demo
- Pod failover testing
- MongoDB replica explanation

---

# 📋 Acceptance Criteria

- Fully working deployment
- Proper Kubernetes usage
- MongoDB Replica Set configured correctly
- No data loss after restart
- Clear explanation in video

---

# 🧪 Future Improvements

- CI/CD Pipeline using GitHub Actions
- Monitoring with Prometheus & Grafana
- Logging with ELK Stack
- Helm Charts
- Terraform Infrastructure

---

# 👨‍💻 Author

## Mohamed Yasser

DevOps Engineer | Kubernetes Enthusiast

---

# ⭐ Conclusion

This project demonstrates a production-style scalable backend architecture using Kubernetes, Docker, MongoDB Replica Set, and Auto Scaling.

The system is scalable, highly available, fault tolerant, and cloud-ready.

---
