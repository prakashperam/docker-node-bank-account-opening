# Bank Account Opening Liveness Check Linux Docker Node.js, a small integration example

## Where this fits

Account opening rules differ by country and by institution. Keep the liveness decision on the server and store only the outcome your compliance team needs, not raw images.

Add passive liveness and face matching to a bank or fintech account-opening flow.

Start here if you need bank account opening liveness check in a Linux Docker (Node.js) app. It wires the FaceOnLive SDK into a simple capture flow you can extend.

## Getting started

1. Download the SDK files from [Face-Liveness-Detection-SDK-Linux releases](https://github.com/FaceOnLive/Face-Liveness-Detection-SDK-Linux/releases).
2. Request a license key from [FaceOnLive](https://solutions.faceonlive.si) and keep it out of source control.
3. Add the SDK following the integration guide in [Face-Liveness-Detection-SDK-Linux](https://github.com/FaceOnLive/Face-Liveness-Detection-SDK-Linux).
4. Start the on-premise SDK service on port 8093, activate it with your license, then start this backend and open `frontend/index.html` in a browser.

Tip: Pass the license key as an environment variable at run time, never bake it into the image.

## Key features

- Digital account opening for banks and neobanks
- Passive liveness with no extra user actions
- Audit-friendly match scores for compliance review
- Built on the [FaceOnLive SDK](https://github.com/FaceOnLive/Face-Liveness-Detection-SDK-Linux), written in JavaScript
- Includes a browser capture page in `frontend/` and a backend in JavaScript

## What you need

- Docker
- Node.js LTS
- The FaceOnLive liveness package or image

## See also

- [Face Recognition SDK](https://solutions.faceonlive.si)
- [Face Liveness Detection SDK](https://solutions.faceonlive.si)
- [ID Card and Passport Recognition SDK](https://solutions.faceonlive.si)

## What's inside

```
docker-node-bank-account-opening/
├── README.md
├── .gitignore
├── server.js
├── package.json
├── Dockerfile
├── frontend/index.html
├── frontend/styles.css
└── frontend/app.js
```

## Security and privacy

- Never commit license keys, secrets or customer images.
- Test liveness and matching with consented test data only.

Released as-is for learning and integration testing. Version history for the engine lives in [Face-Liveness-Detection-SDK-Linux](https://github.com/FaceOnLive/Face-Liveness-Detection-SDK-Linux).
