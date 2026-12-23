# Authentication & OAuth

Choose which credentials the MCP endpoint accepts, and connect an external OAuth 2.1 authorization server if you use one.

Go to **Stores > Configuration > Services > MCP Server** and open **Authentication Mode and OAuth 2.1**.

::: tip
Magento only **validates** OAuth tokens. It never issues them. Tokens come from your own authorization server, such as Keycloak, Auth0, or Okta.
:::

![Authentication Mode and OAuth 2.1 settings](/images/admin/admin-config-oauth-server-issuer.webp)

---

## Authentication Mode

| Mode | Accepts |
|---|---|
| **Bearer** (default) | API keys (`wmcp_...`) and the legacy shared bearer token |
| **Both** | Signed agent requests, API keys, and the bearer token |
| **Signature** | Signed agent requests (HTTP message signatures) only |
| **OAuth 2.1** | Access tokens from your authorization server, plus API keys |

In **OAuth 2.1** mode, the legacy bearer token and signatures are not accepted.

### Which Mode to Pick

* **API keys** are the simplest option. Create one per agent on the [API Keys & Agents](/admin/api-keys.md) page, each with its own scopes.
* **Signed agents** use RFC 9421 HTTP message signatures with `Signature-Input`, `Signature`, and `Content-Digest` headers.
* **OAuth 2.1** fits when your users already sign in through an identity provider.

---

## OAuth 2.1 Fields

These apply only when **Authentication mode** is **OAuth 2.1**.

| Field | Default | What it does |
|---|---|---|
| **Authorization server issuer** | | The exact `iss` value, for example `https://idp.example.com/realms/shop`. Use HTTPS outside local testing. Keys are discovered from `/.well-known/openid-configuration` or `oauth-authorization-server`. |
| **Token audience (resource)** | store secure base URL + `/mcp` | The required `aud` claim. |
| **JWKS URI** | discovered | Optional. Leave empty to discover it from the issuer metadata. |
| **Allowed signing algorithms** | `RS256` | Comma-separated. Supported: `RS256`, `RS384`, `RS512`, `PS256`, `ES256`, `ES384`, `EdDSA`. HMAC algorithms are never accepted. |
| **Scope claim** | `scope` | Claim holding the granted scopes, as a space-separated string or an array. |
| **Maximum scopes for OAuth tokens** | `catalog:read`, `system:read` | Token scopes outside this list are ignored, whatever the authorization server granted. |
| **Key set cache lifetime (seconds)** | 600 | Minimum 60. An unknown key id triggers at most one refresh per minute. |

![OAuth signing algorithms, scope claim, maximum scopes, cache lifetime](/images/admin/admin-config-oauth-sign-algo-and-scope.webp)

MCP clients find your authorization server through `/.well-known/oauth-protected-resource`.

::: warning
Values set in `app/etc/env.php` under `webkul_mcp/auth/*` override these settings. When the mode is set there, the field shows **Use system value** and cannot be changed here.
:::

---

## Steps

1. Select the **Authentication mode**.
2. For **OAuth 2.1**, enter the **Authorization server issuer**.
3. Optional: set **Token audience**, **JWKS URI**, **Allowed signing algorithms**, and **Scope claim**.
4. In **Maximum scopes for OAuth tokens**, select only the scopes OAuth clients may use.
5. Click **Save Config**.

---

## Next Step

Go to [API Keys & Agents](/admin/api-keys.md).
