FROM node:20-slim

WORKDIR /app

COPY . .

ARG CI_COMMIT_SHA
ENV CI_COMMIT_SHA=$CI_COMMIT_SHA

RUN rm -rf node_modules/
RUN rm -rf .next/
RUN rm -rf package-lock.json
RUN npm cache clean --force

# CMD export -p

ARG NODE_ENV
ENV NODE_ENV=$NODE_ENV

RUN npm install --force

RUN npm run $NODE_ENV

EXPOSE 3000

CMD npm run start