# Mveli Website

Official corporate website of **Mveli Technologies Limited**.

## Production

- Primary domain: `https://mveli.ng`
- Hosting: Cloudflare Pages
- DNS: Cloudflare DNS after migration
- Corporate email: Zoho Mail

## Cloudflare Pages

This is a static site. No build command is required. Deploy the repository root as the output directory.

## Important DNS note

When moving `mveli.ng` to Cloudflare DNS, preserve all active Zoho Mail records, including MX, SPF, DKIM and any verification records, before changing authoritative nameservers.

## Security

Do not commit passwords, API keys, tokens, mail credentials or other secrets to this public repository.


## V4 visible correction
Uses new versioned Mveli logo and favicon asset filenames to defeat cache, plus deliberately compact MyRaceTime branding and app previews.
