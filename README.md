# nestjs-production-starter

NestJS order API with validation and duplicate detection.

**Developer preview · MIT**

Use Node 22. Run `npm start` after installation. POST `{"id":"A","quantity":2}` as JSON to http://127.0.0.1:3000/orders. Expect 201, then 409 on a repeated ID. The in-memory collection resets on restart. The example uses explicit decorator calls for plain JavaScript.

## Check locally

```sh
npm install
npm test
node -e "require('./app.cjs')"
```

See [next steps](ROADMAP.md) and [contribution guidance](CONTRIBUTING.md).
