FROM node:22-alpine
# The pipeline passes the Git commit in, so the running app can report which version it is.
ARG COMMIT=unknown
ENV COMMIT=$COMMIT
WORKDIR /app
COPY package.json index.js server.js config.json ./
USER node
EXPOSE 8080
CMD ["node", "server.js"]
