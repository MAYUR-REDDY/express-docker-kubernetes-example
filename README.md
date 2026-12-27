<<<<<<< HEAD
# express-docker-kubernetes-example
A small project on kubernetes scaling and network restrictions
=======
# Express Kubernetes Lab

A small Express Task API for practicing Docker and Kubernetes using Docker Desktop / KIND.

## Run locally

```bash
npm install
npm start
```

Open another terminal:

```bash
curl http://localhost:3000/health
curl -X POST http://localhost:3000/tasks -H 'Content-Type: application/json' -d '{"title":"Learn Kubernetes"}'
curl http://localhost:3000/tasks
```

## API

- GET `/health`: liveness endpoint
- GET `/ready`: readiness endpoint (currently always returns ready)
- GET `/tasks`: list tasks
- POST `/tasks`: create task with JSON body `{ "title": "..." }`
- DELETE `/tasks/:id`: delete a task

Tasks are held in memory and reset on restart. Multiple replicas do not share tasks.

## Your Docker exercise

Write your own `Dockerfile`. Use a Node.js LTS base image, `/app` workdir, copy package manifests, install dependencies, copy source, document port 3000, and start with `npm start`.

Build and test:

```bash
docker build -t express-task:v1 .
docker run --rm -p 3000:3000 express-task:v1
```

## Your Kubernetes exercise

No Kubernetes manifests are included, so you can create them yourself.

1. Create namespace `express-lab`.
2. Create a Pod using image `express-task:v1`, port 3000, and `imagePullPolicy: IfNotPresent`.
3. Replace the Pod with a Deployment named `express-deploy` with 2 replicas and label `app: express-task`.
4. Create a ClusterIP Service named `express-service`, selecting `app: express-task`, with port 80 and targetPort 3000.
5. Test with `kubectl port-forward svc/express-service 8080:80 -n express-lab`.
6. Add ConfigMap, Secret, liveness/readiness probes, resource requests/limits, and try a rolling update.

For a KIND cluster created with the `kind` CLI, check `kind get clusters` and load your local image with `kind load docker-image express-task:v1 --name <cluster-name>`. Docker Desktop-managed KIND clusters may use a different image-loading workflow. Check `kubectl config current-context` and `kubectl get nodes` first.
>>>>>>> b3e0de5 (Initial commit: Express Docker Kubernetes deployment)
