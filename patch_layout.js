const fs = require('fs');
let code = fs.readFileSync('app/layout.tsx', 'utf8');
if (!code.includes('metadataBase')) {
  code = code.replace(
    /export const metadata: Metadata = \{/,
    "export const metadata: Metadata = {\n  metadataBase: new URL('https://enterprise.accredian.com'),"
  );
  fs.writeFileSync('app/layout.tsx', code);
}
