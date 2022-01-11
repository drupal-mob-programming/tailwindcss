# This Dockerfile is intended for development purposes and isn't required for
# using this theme.

FROM node:alpine

ENTRYPOINT sh

ARG NODE_ENV=production
ENV NODE_ENV="${NODE_ENV}" \
  PATH=${PATH}:/code/node_modules/.bin

WORKDIR /code

RUN apk add --no-cache bash \
  && chown node:node -R /code

COPY --chown=node:node package.json .

USER node

RUN yarn install && yarn cache clean

COPY --chown=node:node . .
