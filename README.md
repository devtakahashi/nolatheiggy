# Nola Club carousel and avatar update

Replace the root **app.js** in **devtakahashi/nolatheiggy** with the file in this ZIP. Commit the change. It uses the media already in the repository.

## Shared comments

The current GitHub site stores comments in the browser. If you use the optional Cloudflare Worker for shared discussion, deploy the included updated Worker so uploaded avatars can be shared.

For an existing D1 database created by the earlier Worker, run the following once from the worker folder:

    npx wrangler d1 execute nola-club-discussion --remote --file=./avatar-migration.sql

For a new blank D1 database, run schema.sql in place of avatar-migration.sql. Set your actual database ID in wrangler.toml first. Then deploy the Worker and set discussionURL in the root app.js to its HTTPS URL.
