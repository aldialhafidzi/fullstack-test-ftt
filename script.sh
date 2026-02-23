#!/bin/bash

set -e

MODE=$1

if [ -z "$MODE" ]; then
  echo "Usage: ./script.sh [dev|prod|down]"
  exit 1
fi

if [ "$MODE" = "dev" ]; then
  echo "🚀 Starting Development Environment..."
  docker compose -f docker-compose.yml -f docker-compose.dev.yml up --build

elif [ "$MODE" = "prod" ]; then
  echo "🚀 Starting Production Environment..."
  docker compose -f docker-compose.yml -f docker-compose.prod.yml up --build

elif [ "$MODE" = "down" ]; then
  echo "🛑 Stopping All Containers..."
  docker compose down -v

else
  echo "❌ Invalid mode. Use: dev | prod | down"
  exit 1
fi