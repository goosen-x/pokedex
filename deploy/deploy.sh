#!/bin/sh
# Выкладка на goosen: берёт образ последнего коммита main (его собирает GitHub Actions) и перезапускает сайт.
# Запуск: ssh goosen /root/pokedex/deploy/deploy.sh. Вернуть прошлую версию: TAG=<коммит> /root/pokedex/deploy/deploy.sh
set -e
cd "$(dirname "$0")/.."
git pull -q --ff-only
export TAG="${TAG:-$(git rev-parse HEAD)}"
image="ghcr.io/goosen-x/pokedex:$TAG"

# Сразу после пуша образ ещё собирается: ждём до пяти минут
i=0
until docker pull -q "$image" 2>/dev/null; do
	i=$((i + 1))
	[ "$i" -lt 60 ] || { echo "Образа $image нет. Проверьте сборку: gh run list -R goosen-x/pokedex"; exit 1; }
	sleep 5
done

docker compose -f deploy/compose.yml up -d --wait --wait-timeout 60
docker image prune -f >/dev/null
echo "Выложен $TAG"
