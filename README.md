# Dimensions3
 Spigot page: https://www.spigotmc.org/resources/dimensions-custom-portals.83982/
 
 Wiki: https://astaspastagam.gitbook.io/first-steps/

 Javadocs: https://astaspasta.alwaysdata.net/javadocs/
 
 The source code for the free addons can be found here: https://github.com/xXastaspastaXx/Dimensions-3-Free-Addons

## Website

The [Dimensions website](website/) includes the documentation and portal editor.
It builds separately from the Gradle projects. Use Bun and Node.js 23.11 or newer.

```sh
cd website
bun install --frozen-lockfile
bun run dev
```

For local credentials, copy [website/.env.example](website/.env.example) to
`website/.env` and fill in the values you need. Keep this file private.

For Cloudflare Workers Builds, connect the `dimensions` Worker to
`saboooor/Dimensions` on `main`. Set the root directory to `website`, the build
command to `bun run build`, and the deploy command to `bun run deploy`.
