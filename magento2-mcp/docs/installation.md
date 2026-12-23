# Installation

Install the module files, then the Composer packages, then run the Magento setup commands.

---

## 1. Upload the Module Files

1. Download the extension package from your Webkul account and extract the `.zip` archive.
2. Upload the extracted `app` folder into your Magento root directory. The module files must end up in:

   ```bash:no-line-numbers
   app/code/Webkul/Mcp
   ```

---

## 2. Install the Composer Packages

Run this from the Magento root directory:

```bash:no-line-numbers
composer require mcp/sdk:^0.8.1 nyholm/psr7:^1.8
```
<ExplainCode explanation="mcp/sdk is the Model Context Protocol server library. nyholm/psr7 provides the HTTP request and response objects the server uses. Both are required." />

---

## 3. Run the Setup Commands

Run these in order from the Magento root directory:

```bash:no-line-numbers
php bin/magento module:enable Webkul_Mcp
php bin/magento setup:upgrade
```
<ExplainCode explanation="Enables Webkul_Mcp and creates its database tables for API keys and registered agents." />

```bash:no-line-numbers
php bin/magento setup:di:compile
```
<ExplainCode explanation="Compiles dependency injection configuration and generates the classes the module needs." />

```bash:no-line-numbers
php bin/magento setup:static-content:deploy -f
```
<ExplainCode explanation="Publishes the chat widget's JavaScript and CSS to pub/static. Required in production mode. The -f flag forces deployment in developer mode." />

```bash:no-line-numbers
php bin/magento cache:flush
```
<ExplainCode explanation="Clears all Magento caches so the new configuration and layouts take effect." />

---

## What the Installation Adds

* Database table `webkul_mcp_api_key` for API keys. Only a hash of each key is stored.
* Admin menu **System > MCP Server** with two entries:
  * **API Keys & Agents**: create and revoke credentials.
  * **Configuration**: opens **Stores > Configuration > Services > MCP Server**.

![System > MCP Server admin menu](/images/admin/admin-menu-mcp.webp)

---

## Next Step

Go to [Activation](/activation.md).
