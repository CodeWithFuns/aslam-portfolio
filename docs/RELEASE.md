# Publishing the clean source

These are instructions for an explicitly approved publication. Preparing this repository and its local initial commit does not publish anything.

## GitHub

1. Review the source manifest and the local initial commit. This repository must contain one root commit and no inherited history or legacy tags.
2. After approval, create a new, empty GitHub repository. Do not initialize it with another README, licence or Git history. Choose its visibility deliberately.
3. From this clean repository's root, substitute the new repository URL and run the following commands only after publication is approved:

```sh
git status --short
git log --oneline
git remote add origin NEW_EMPTY_REPOSITORY_URL
git push -u origin main
```

Push only `main` from this repository. Do not mirror, merge or import historical branches or tags from another repository. Keep any legacy repository and backups separate. A new source snapshot does not remove information from an older remote, forks, clones, caches or prior deployments.

## Keep the existing Netlify URL

Use the existing Netlify project for **aslamansari.netlify.app**. Keep its project/site identity, name and production domains unchanged. Do not create a replacement Netlify project to perform this source migration.

1. Before changing the source connection, record the currently published deployment. If you want to review the new build before it replaces the live version, use **Deploys → Lock to stop auto publishing**. [Netlify documents locked deploys here.](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/#locked-deploys)
2. After deployment/source-connection approval, open **Project configuration → Developer settings → Continuous deployment → Repository → Manage repository → Link to a different repository**, and select the new clean repository. Authorize access to that repository. [Official repository linking instructions.](https://docs.netlify.com/build/git-workflows/repo-permissions-linking/#change-linked-git-repository)
3. Select production branch `main`. Use the repository root as the base/package directory, not a `release_clean` subdirectory. Retain `npm run build`, publish `dist` and Node 22 from `netlify.toml`. This site needs no application secrets or private reference documents to build.
4. Relinking activates builds, even if builds were previously stopped. Treat it as a deployment-capable action. Review the build log and deploy preview before publishing or unlocking the production deployment. [Official build activation behavior.](https://docs.netlify.com/build/configure-builds/stop-or-activate-builds/)
5. Check the existing production URL, nested routes, missing-page 404s, CV download, metadata and both themes after the approved deployment. Keep the previous successful deploy available for rollback.

Changing the linked source on the same project is the intended way to retain its existing URL; this relies on preserving that project's identity and domain settings. Account permissions, plan capabilities, existing dashboard overrides and live deployment behavior must be checked in the owner's account. They have not been changed or certified by local testing.
