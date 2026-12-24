# Образ собирает GitHub Actions (.github/workflows/build.yml): сайт уже построен на машине GitHub, сюда попадает только готовое
FROM node:24-bookworm-slim
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3030 HOSTNAME=0.0.0.0
WORKDIR /app
COPY --chown=node:node .next/standalone ./
COPY --chown=node:node .next/static ./.next/static
COPY --chown=node:node public ./public
# Сюда подключается том: готовые размеры картинок и ответы PokeAPI переживают выкладку
RUN mkdir -p .next/cache && chown node:node .next/cache
USER node
EXPOSE 3030
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --start-interval=1s --retries=3 \
	CMD ["node", "-e", "fetch('http://127.0.0.1:3030/quiz').then((r) => process.exit(r.ok ? 0 : 1), () => process.exit(1))"]
CMD ["node", "server.js"]
