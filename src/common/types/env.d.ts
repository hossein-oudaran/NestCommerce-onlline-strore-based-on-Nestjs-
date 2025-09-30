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
  }
}
