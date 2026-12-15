# Block usernames and email addresses

Use this setting to reject specific customer identities even when the visitor completes Turnstile.

1. Go to **Stores → Configuration → Webkul → CloudFlare Turnstile → Blocked Username Settings**.
2. Set **Enable Blocked Username Feature** to **Yes**.
3. Enter one username or email address per line in **Blocked Usernames**. The comparison uses complete values and ignores case.
4. Set **Error Message** to the message customers should see. Save the configuration.
5. Try a listed test account, then an unlisted account. Remove the test entry and save again.

![Blocked Username Settings](/images/admin-blocked-usernames.webp)

The list is checked on customer login, account creation, account edits and password reset.

This list is independent of widget appearance. To restore access for one customer, remove their entry. Check the list before issuing a recovery link for a rejected username.
