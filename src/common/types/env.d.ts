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
    RESET_PASSWORD_SECRET: string;

 //* S3
    S3_SECRET_KEY: string;
    S3_ACCESS_KEY: string;

    S3_BUCKET_NAME: string;
    S3_ENDPOINT: string;

    //* ZARINPAL

    ZARINPAL_REQUEST_URL: string;

    ZARINPAL_VERIFY_URL: string;

    ZARINPAL_GATEWAY_URL: string;

    ZARINPAL_MERCHANT_ID: string;
  }
}
