namespace NodeJS {
  interface ProcessEnv {
    //* application
    PORT: number;
    //* database
    DB_PORT: number;
    DB_NAME: string;
    DB_HOST: string;
    DB_USERNAME: string;
    DB_PASSWORD: string;

    //*JWT
    ACCESS_TOKEN_SECRET: string;
    REFRESH_TOKEN_SECRET: string;

    //* ZARINPAL

    ZARINPAL_REQUEST_URL: string;

    ZARINPAL_VERIFY_URL: string;

    ZARINPAL_GATEWAY_URL: string;

    ZARINPAL_MERCHANT_ID: string;
  }
}
