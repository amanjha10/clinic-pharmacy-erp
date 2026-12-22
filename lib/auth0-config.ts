import { getEnv } from "@/lib/env";

export const isAuth0Configured = () => {
  return Boolean(
    getEnv("AUTH0_DOMAIN") &&
    getEnv("AUTH0_CLIENT_ID") &&
    getEnv("AUTH0_CLIENT_SECRET") &&
    getEnv("AUTH0_SECRET"),
  );
};
