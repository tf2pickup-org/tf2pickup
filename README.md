<h1 align="center">
  <a href="https://tf2pickup.pl">
    <img src="images/readme/github-logo.png" alt="tf2pickup.org logo" width="128" height="128">
  </a>
</h1>

<h3 align="center">tf2pickup.org</h3>

<p align="center">
  <a href="https://github.com/tf2pickup-org/tf2pickup/actions/workflows/test.yml">
    <img src="https://github.com/tf2pickup-org/tf2pickup/actions/workflows/test.yml/badge.svg" alt="Test status">
  </a>

  <a href="https://opensource.org/licenses/MIT">
    <img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="MIT license">
  </a>
</p>

<p align="center">
  <a href="https://docs.tf2pickup.org/"><strong>Documentation »</strong></a>
</p>

<br />

tf2pickup.org was created with a simple objective in mind. Make it as easy and accessible for twelve players to play a 6v6 pick-up game in Team Fortress 2 as possible.

## Local deployment

### Setup

- Clone the repository or download a zipped release of your choice
- Open the terminal inside the repository folder
- Install the dependencies

  ```bash
  $ pnpm install
  ```

- Copy and rename `sample.env` to `.env` and adjust your environment values, mainly:
  - `STEAM_API_KEY` - your [Steam API key](https://steamcommunity.com/dev/apikey), the "Domain Name" can be set to anything you like,
  - `LOGS_TF_API_KEY` - your [logs.tf API key](https://logs.tf/uploader),
  - `SUPER_USER` - your SteamID64,
  - `LOG_RELAY_ADDRESS` - your IP address in the local network.

### Deployment

- Start the required services

  ```bash
  $ docker-compose up -d
  ```

- Finally, run the server in development mode

  ```bash
  $ pnpm dev
  ```

  By default, the server is listening on port 3000 .

### Seeded instance and screenshots

`pnpm dev:seed` starts the dev server with test auth on a throwaway `tf2pickup-dev-seed` database (dropped on every start, on the MongoDB host from `MONGODB_URI`, default `localhost:27017`). It ignores `.env`, honors `APP_PORT` and `QUEUE_CONFIG`, and seeds nine players from `tests/data.ts`: an admin, five in the queue and three more online, plus a few chat messages. It prints a link that signs you in as the admin.

```bash
$ APP_PORT=3100 pnpm dev:seed
```

`pnpm screenshots [base URL] [output directory]` signs in via test auth and saves the queue page, the mobile chat and online-player sheets, and the latest game (if any) at phone and desktop widths. It defaults to `http://localhost:3000` and `./screenshots`; set `SCREENSHOTS_STEAM_ID` to sign in as someone else. Run it into `before/` and `after/` directories to compare a change. Views are listed in `scripts/screenshots.ts`.

## Docker images

```bash
$ docker pull ghcr.io/tf2pickup-org/tf2pickup:latest
```
