# Baota / PM2 Upgrade

This version uses locale routes in app/[locale], a local JSON CMS, and /blog.
Old /posts URLs redirect to /blog. WordPress articles are not imported automatically.

Deploy the upgrade branch into a separate directory first. Keep the existing
production directory and PM2 process available for rollback.

```bash
git clone -b upgrade https://github.com/896277343/sf6inswitchgearhome.git /www/wwwroot/sf6inswitchgear-upgraded
cd /www/wwwroot/sf6inswitchgear-upgraded
cp .env.example .env.local
```

Edit .env.local before building:

- NEXT_PUBLIC_SITE_URL=https://sf6inswitchgear.com
- CMS_API_KEY: a unique random secret, at least 32 characters
- CMS_DATA_DIR=/www/wwwroot/sf6inswitchgear-data
- INQUIRY_ENDPOINT_URL: your actual inquiry receiver URL
- SITE_BUILD_DIR=.next-local

The PM2 user must be able to write to CMS_DATA_DIR. Back up that directory
separately: it contains articles, translations, settings and uploaded media.
Never commit .env.local or CMS data to Git.

```bash
npm ci --include=dev
npm run build
pm2 start npm --name sf6-upgrade -- start -- -p 3001 -H 0.0.0.0
```

Test port 3001, product pages, /blog, sitemap.xml and inquiry delivery before
changing the Nginx upstream from port 3000 to 3001. Keep the old PM2 process
running until verification is complete. The included deploy.sh targets /srv
and systemd; it is not the Baota/PM2 deployment command.
