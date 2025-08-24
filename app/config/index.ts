import { cleanEnv, str, url, num } from "envalid";

export default cleanEnv(process.env, {
  RAVEN_ENDPOINTS: url({
  	desc: "RavenDB server endpoints",
  	devDefault: "http://localhost:8080"
  }),
  RAVEN_DATABASE: str({
  	desc: "RavenDB database name",
  	devDefault: "enfusion"
  }),
  RAVEN_CERTIFICATE: str({
    desc: "RavenDB certificate",
    default: "",
    devDefault: undefined
  }),
  RAVEN_PASSWORD: str({
    desc: "RavenDB password",
    default: "",
    devDefault: undefined
  }),
  RAVEN_EXPIRATION_FREQ: num({
    desc: "Expiration delete frequency in seconds",
    default: 60 * 60 * 36,
  }),
  JWT_SECRET: str({
  	desc: "Secret for JsonWebToken Enc/Dec",
  	devDefault: "helloworld!"
  }),
  X_CLIENT_ID: str({
    desc: "Twitter Client Id"
  }),
  X_CLIENT_SECRET: str({
    desc: "Twitter Client Secret"
  }),
  BASE_URL: str({
    desc: "Base Url of Application",
    default: "https://app.aienfusion.com",
    devDefault: "http://localhost:5173"
  })
});