# bun
A minimal web server built with [Bun](https://bun.sh), with no dependencies. It serves an HTML page, a 404 page and static files from `public/`, and sends security headers on every response.

![static-site](public/images/static-site.png)

### Running locally
Install Bun 1.4.5 or later.

`curl -fsSL https://bun.sh/install | bash`

Start the server with `bun start`, or `bun dev` to restart on file changes. It listens on `PORT` (default 3000), and `/healthz` returns `ok` for health checks.

### Running with Docker
`docker build -t bun-app .`

`docker run -p 3000:3000 bun-app`

### Deploying on Railway
Click the button below to deploy the app on Railway.

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/PnQkK-?referralCode=alphasec)
