declare namespace NodeJS {

  interface ProcessEnv {
    API_PORT: string;
    API_HOST: string;
    PRIVATE_KEY: string;
    RESET_PASSWORD_KEY: string;
    DB_NAME: string;
    DB_USER: string;
    DB_PASSWORD: string;
    DB_HOST: string;
    DB_PORT: string;
  }

}