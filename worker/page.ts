/** The plain page shown when the form is posted without its script. */
const escape = (text: string) => text.replace(/[&<>"']/g, (character) => `&#${character.charCodeAt(0)};`);

/** `written` is the visitor's message, given back so that it is not lost. */
export function page(sent: boolean, details: string[], written: string): string {
  const title = sent ? 'Message sent' : 'Message not sent';
  // A browser drops the first line break inside a textarea, so there is one to spare.
  const copy = written
    ? `<p><label for="written">Here is what you wrote, so you can copy it:</label></p>
<textarea id="written" rows="10" readonly>\n${escape(written)}</textarea>`
    : '';
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${title}: Christopher Bloom</title>
<style>
:root { color-scheme: light dark; }
body { max-width: 36rem; margin: 3rem auto; padding: 0 1.25rem; font: 1.125rem/1.6 'Times New Roman', Times, serif; }
textarea { box-sizing: border-box; width: 100%; font: 1rem/1.5 monospace; }
</style>
</head>
<body>
<h1>${title}</h1>
${details.map((detail) => `<p>${escape(detail)}</p>`).join('\n')}
${copy}
<p><a href="/">Go to the home page</a></p>
</body>
</html>
`;
}
