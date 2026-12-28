# The contact form

The site is static. This folder is the one exception: a small Cloudflare Worker that answers `POST /api/contact`. It checks the message, checks with Cloudflare Turnstile that a person sent it, and delivers it by email. Every other address is served as a static file, without running any of this code.

| File | What it does |
| --- | --- |
| `index.ts` | Sends `/api/contact` to the form's code and everything else to the static files |
| `contact.ts` | The checks, in order, and the answers a visitor sees |
| `fields.ts` | The rules for each field, shared with the form in the browser |
| `turnstile.ts` | Asks Cloudflare whether the robot check was passed |
| `delivery.ts` | Sends the message. Another way of sending means one more function here |
| `page.ts` | The plain page for a form sent without its script |

The form itself is `src/components/contact/ContactForm.astro`, with `src/scripts/contact-form.ts`. It is on the page at `/contact/`.

## Turning it on

Until every step is done, visitors see no form. Do the steps in this order.

1. **Push the code to `main` and wait for the deploy to finish.** Cloudflare only accepts secrets on a Worker that has code, so this comes first.

2. **Set up sending.** In the [Cloudflare dashboard](https://dash.cloudflare.com), open **Compute > Email Service > Email Sending** and select **Onboard Domain**. Choose the subdomain `forms.christopherbloom.me`, and not `christopherbloom.me` itself. Check that every record in the list has `forms` in its name, then select **Done**.

   Leave **Email Routing** alone. It takes over the mail records of the main domain.

3. **Say where messages go.** Open **Compute > Email Service > Email Routing > Destination Addresses**, add the address that should receive messages, and select the link in the email Cloudflare sends there. Adding an address does not turn Email Routing on.

4. **Make the robot check.** Open **Turnstile** and select **Add widget**. Name it `Contact form`, add the hostname `christopherbloom.me`, keep the mode **Managed**, and select **Create**. Keep the page open: the next two steps need its two keys.

5. **Add two secrets.** Open **Workers & Pages > christopherbloom-me > Settings > Variables and Secrets**. Add each with the type **Secret**, then deploy:

   | Name | Value |
   | --- | --- |
   | `TURNSTILE_SECRET_KEY` | the secret key from step 4 |
   | `CONTACT_TO` | the address from step 3 |

6. **Show the form.** On the same Worker, open **Settings > Build > Build variables and secrets** and add `PUBLIC_TURNSTILE_SITE_KEY` with the site key from step 4. This key is public. Then open the latest build and retry it.

7. **Send yourself a message** from the live site, and reply to it. If it is not in the inbox, look in spam.

To take the form off the site, delete `PUBLIC_TURNSTILE_SITE_KEY` and build again. The page at `/contact/` then has its title and nothing under it.

### Why a subdomain

Setting up Email Sending adds a DMARC record that tells other mail services to reject mail Cloudflare did not sign. On the main domain that would cover mail sent from the existing mailbox too. On `forms.christopherbloom.me` it covers the form alone. The main domain's own mail records stay as they are either way.

### Cost

Nothing. Sending to a verified destination address is free on every Cloudflare plan, and so are Turnstile and this much Worker use.

## When something goes wrong

A message counts as sent only once Cloudflare has accepted it. Otherwise the visitor is told, and keeps their text.

- **The form says it is not working.** A secret or binding is missing or wrong. The Worker's **Logs** name which one. They never hold names, addresses or messages.
- **The form says sent, and nothing arrived.** Cloudflare can still reject a message as spam after accepting it, and nothing tells the visitor. **Email Service > Email Sending > Activity log** lists every message for 30 days. With **Email preview** on, which is the default, it also shows the text for about seven days.
- **Leave "Drop suppressed recipients" off.** With it on, a message could be dropped without an error.

## Working on it

```sh
bun test worker      # the tests, without network access
```

To try the form itself, build with Cloudflare's test key and run the Worker on your own machine. It needs no account, sends nothing, and writes each message to a file whose path it prints.

```sh
PUBLIC_TURNSTILE_SITE_KEY=1x00000000000000000000AA bun run build
bunx wrangler dev --var CONTACT_TO:owner@example.com --var TURNSTILE_SECRET_KEY:1x0000000000000000000000000000000AA
```

The test secret works on `localhost` only. On a public address the Worker refuses it.
