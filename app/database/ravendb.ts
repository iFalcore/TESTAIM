import logger from "~/utils/logger";
import config from "~/config";

import DocumentStore, {
  ConfigureExpirationOperation,
  type IAuthOptions,
  type IDocumentStore,
} from "ravendb";



class RavenDB {
  #authOptions: IAuthOptions = {
    certificate: undefined,
    password: undefined,
    type: undefined,
  };
  #store: IDocumentStore | null = null;

  constructor(store?: IDocumentStore) {
    if (store) {
      this.#store = store;
    }
  }

  private initialize() {
    if (this.#store) return;

    if (process.env.NODE_ENV === "production") {
      const cert = this.prepareCertificate(config.RAVEN_CERTIFICATE);
      this.verifyForProduction(cert);
      this.#store = new DocumentStore(
        config.RAVEN_ENDPOINTS,
        config.RAVEN_DATABASE,
        this.#authOptions
      );
    } else {
      this.#store = new DocumentStore("http://localhost:8080", config.RAVEN_DATABASE);
    }

    this.#store.initialize();
    logger.info("RavenDB initialized");

    this.configureExpiration();
  }

  private async configureExpiration() {
    const expirationConfiguration = {
      disabled: false,
      deleteFrequencyInSec: config.RAVEN_EXPIRATION_FREQ,
    };

    const configureExpirationOp = new ConfigureExpirationOperation(
      expirationConfiguration
    );

    try {
      const res = await this.#store!.maintenance.send(configureExpirationOp);
      logger.info("Expiration configuration set", { result: res });
    } catch (err) {
      logger.error("Failed to set expiration", { error: err });
    }
  }

  public openSession() {
    this.initialize();
    return this.#store!.openSession();
  }

  public openBulkInsert() {
    this.initialize();
    return this.#store!.bulkInsert();
  }

  private prepareCertificate(certificate: string | undefined): string {
    if (!certificate && process.env.NODE_ENV === "production") {
      throw new Error("RavenDB certificate is required in production");
    }
    return certificate ? certificate.replace(/\\n/g, "\n") : "";
  }

  private verifyForProduction(certificate: string | undefined) {
    if (process.env.NODE_ENV === "production") {
      if (!certificate) throw new Error("Missing RavenDB Certificate");
      if (!config.RAVEN_PASSWORD) throw new Error("Missing RavenDB Password");
      this.#authOptions.password = config.RAVEN_PASSWORD;
      this.#authOptions.certificate = certificate;
      this.#authOptions.type = "pem";
    }
  }
}

export default new RavenDB();