# Redis Practice

A hands-on Node.js and Express repository for practicing Redis data structures and real application patterns. It serves as a continuously growing learning workspace covering caching, temporary data, profile storage, queues, and Redis-backed application features.

Built while exploring Redis in depth, with Docker-based local infrastructure and small, isolated examples that demonstrate when and why to use each Redis structure.

## Learning Goals

- Understand Redis data structures and their application-level use cases.
- Compare approaches such as JSON strings versus hashes.
- Practice TTLs, key naming, queues, and cache behavior.
- Learn Redis integration with Node.js using `ioredis`.
- Explore Express APIs backed by Redis.
- Progress toward production patterns such as BullMQ, retries, rate limiting, Streams, atomic operations, and scaling.

## Topics Covered

- Redis strings and key-value storage
- Redis hashes and hash field updates
- JSON storage inside Redis
- Key existence and deletion
- Time-to-live (TTL) and OTP expiry
- Redis lists for FIFO-style queue behavior
- Redis and MongoDB health checks
- Docker Compose for local Redis and MongoDB services
- Express route organization and REST-style examples

Future topics will be added as separate examples while this repository grows.

## Prerequisites

- Node.js and npm
- Docker with Docker Compose

## Start Redis and MongoDB

```bash
docker compose up -d
```

This starts:

- Redis on `localhost:6379`
- MongoDB on `localhost:27017`

Redis and MongoDB data are persisted in the `redis_data` and `mongo_data` Docker volumes.

## Install and Run

```bash
npm install
npm start
```

The Express server listens on `http://localhost:3000`.

> The application currently uses fixed local connection URLs. Redis is available at `redis://localhost:6379`, and MongoDB is available at `mongodb://localhost:27017/mydb`.

## Implemented Examples

| Area | Redis data structure | Implemented location |
| --- | --- | --- |
| Site banner | String | `src/site-banner/` |
| OTP with expiry | String with TTL | `src/otp-service-with-ttl/` |
| Profile storage comparison | String containing JSON or hash | `src/profile-json-vs-hash/` |
| Email queue | List | `src/email-queue-with-lists/` |
| BullMQ queue | BullMQ | `src/queue-with-bullmq/` (not implemented yet) |

## API Examples

### Health Checks

- `GET /redis` - check the Redis connection
- `GET /mongo` - check the MongoDB connection

### Site Banner

```bash
curl -X POST http://localhost:3000/site-banner/banner \
  -H "Content-Type: application/json" \
  -d '{"message":"Welcome"}'

curl http://localhost:3000/site-banner/banner
curl http://localhost:3000/site-banner/banner/exists
curl -X DELETE http://localhost:3000/site-banner/banner
```

### OTP

```bash
curl -X POST http://localhost:3000/otp/generate \
  -H "Content-Type: application/json" \
  -d '{"phoneNumber":"1234567890"}'

curl -X POST http://localhost:3000/otp/verify \
  -H "Content-Type: application/json" \
  -d '{"phoneNumber":"1234567890","otp":"123456"}'

curl http://localhost:3000/otp/1234567890/ttl
```

Generated OTPs expire after 30 seconds.

### Profile: JSON String vs Hash

```bash
curl -X POST http://localhost:3000/profile/user/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Ada","email":"ada@example.com"}'

curl http://localhost:3000/profile/user/1

curl -X POST http://localhost:3000/profile/user-hash/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Ada","email":"ada@example.com"}'

curl http://localhost:3000/profile/user-hash/1

curl -X PUT http://localhost:3000/profile/user-hash/1 \
  -H "Content-Type: application/json" \
  -d '{"email":"updated@example.com"}'
```

### Email Queue Using a Redis List

```bash
curl -X POST http://localhost:3000/queue/email \
  -H "Content-Type: application/json" \
  -d '{"to":"ada@example.com","subject":"Hello","body":"Test message"}'

curl http://localhost:3000/queue/email/process-one
```

Jobs are added with `LPUSH` and removed with `RPOP`, so the queue processes the oldest available job first.

## Redis Practices to Explore Next

- Cache-aside and write-through caching
- TTLs and cache invalidation
- Fixed-window and sliding-window rate limiting
- Counters and approximate unique counts
- Leaderboards with sorted sets
- Pub/Sub notifications
- Redis Streams and consumer acknowledgements
- BullMQ workers, retries, backoff, and dead-letter queues
- Atomic operations, Lua scripts, and idempotency
- Pipelines, replicas, Redis Cluster, persistence, and eviction policies

These examples are for learning. Additional validation for security, concurrent access, retry behavior, and data durability is needed before production use.
