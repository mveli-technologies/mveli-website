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


## Brand correction update

This revision replaces the earlier reconstructed Mveli SVG logo assets with PNG artwork taken directly from the approved Mveli visual reference and replaces the favicon/app mark accordingly.

It also adds authentic MyRaceTime product branding and current application screenshots supplied by the product owner.

The approved Mveli logo should not be reconstructed from generic text for production use. A final outlined vector master can be commissioned separately.

## Layout refinement

This revision reduces the visual weight of MyRaceTime on the Mveli corporate site:
- compact MyRaceTime logo sizing
- normalized application preview cards
- consistent device-style crops
- reduced homepage product-card height
- preserved Mveli as the dominant corporate brand
