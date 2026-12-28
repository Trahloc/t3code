import { makeOAuthClient } from "alchemy/Auth/OAuthFlow";
import * as Redacted from "effect/Redacted";

export { OAuthCredentials, OAuthError, type Authorization } from "alchemy/Auth/OAuthFlow";

/**
 * OAuth client configuration for this vendored reference snapshot.
 *
 * Supply PLANETSCALE_OAUTH_CLIENT_SECRET outside source control. For a separate
 * application registration, also set PLANETSCALE_OAUTH_CLIENT_ID and register
 * OAUTH_REDIRECT_URI. The callback and token transport retain the native API.
 * This snapshot intentionally carries no registered application client secret.
 */
export const OAUTH_CLIENT_ID = process.env.PLANETSCALE_OAUTH_CLIENT_ID ?? "pscale_app_aa12e3938baebb788aac443f66e422da";
export const OAUTH_CLIENT_SECRET = Redacted.make(
  process.env.PLANETSCALE_OAUTH_CLIENT_SECRET ?? "",
);

export const OAUTH_REDIRECT_URI = "https://alchemy.run/auth/callback";
export const OAUTH_LOCAL_CALLBACK_URI = "http://localhost:9976/auth/callback";
export const OAUTH_ENDPOINTS = {
  // PlanetScale's own .well-known OAuth discovery doc declares this as
  // the authorization_endpoint — NOT auth.planetscale.com/oauth/authorize
  // (which their public docs cite). The auth.planetscale.com alias does
  // render a consent screen but emits codes whose resulting tokens lack
  // a `sub` claim, so the resource API at api.planetscale.com rejects
  // them as invalid. Use the canonical endpoint.
  authorize: "https://app.planetscale.com/oauth/authorize",
  token: "https://auth.planetscale.com/oauth/token",
};

const client = makeOAuthClient({
  clientId: OAUTH_CLIENT_ID,
  endpoints: OAUTH_ENDPOINTS,
  redirectUri: OAUTH_REDIRECT_URI,
  localCallbackUri: OAUTH_LOCAL_CALLBACK_URI,
  auth: { kind: "clientSecret", clientSecret: OAUTH_CLIENT_SECRET },
  // PlanetScale's docs show the token endpoint with all parameters in the
  // query string (https://planetscale.com/docs/api/reference/oauth). Their
  // .well-known discovery doc advertises client_secret_basic /
  // client_secret_post instead, but both behave identically to the
  // query-string form in practice, so we follow the public docs literally.
  tokenTransport: "query",
});

export const { authorize, callback, exchange, exchangeCallbackInput, refresh, usesCurrentClient } =
  client;
