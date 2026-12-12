# Releasing the portfolio

The production source is `CodeWithFuns/aslam-portfolio`, connected to the existing Netlify project for `aslamansari.netlify.app`. These instructions are for explicitly approved releases. Local edits and verification do not authorize a commit, push or deployment.

## GitHub

1. Review the pending changes, privacy-reviewed assets and refreshed source manifest. Do not import historical branches or tags from the legacy repository.
2. Run `npm ci`, `npm run build` and the relevant local checks with Node 22. Review both themes and the generated `dist/` output.
3. Obtain explicit approval for the reviewed commit and intended publication. From this repository's root, first inspect:

```sh
git status --short
git diff --stat
git remote -v
```

4. Only after approval, commit the reviewed file set and push the approved production branch. Treat a push to the connected `main` branch as deployment-capable; continuous deployment may build and publish it automatically.

Keep the legacy repository and backups separate. This source repository does not remove information from an older remote, forks, clones, caches or prior deployments.

## Keep the existing Netlify URL

Use the existing Netlify project for **aslamansari.netlify.app**. Keep its project/site identity, name and production domains unchanged. Do not create a replacement Netlify project to perform this source migration.

Ordinary source updates use the existing repository connection. The relinking steps below apply only if that connection needs to change, under separate approval.

1. Before changing the source connection, record the currently published deployment. If you want to review the new build before it replaces the live version, use **Deploys → Lock to stop auto publishing**. [Netlify documents locked deploys here.](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/#locked-deploys)
2. After deployment/source-connection approval, open **Project configuration → Developer settings → Continuous deployment → Repository → Manage repository → Link to a different repository**, and select the new clean repository. Authorize access to that repository. [Official repository linking instructions.](https://docs.netlify.com/build/git-workflows/repo-permissions-linking/#change-linked-git-repository)
3. Select production branch `main`. Use the repository root as the base/package directory, not a `release_clean` subdirectory. Retain `npm run build`, publish `dist` and Node 22 from `netlify.toml`. This site needs no application secrets or private reference documents to build.
4. Relinking activates builds, even if builds were previously stopped. Treat it as a deployment-capable action. Review the build log and deploy preview before publishing or unlocking the production deployment. [Official build activation behavior.](https://docs.netlify.com/build/configure-builds/stop-or-activate-builds/)
5. Check the existing production URL, nested routes, missing-page 404s, CV download, metadata and both themes after the approved deployment. Keep the previous successful deploy available for rollback.

Changing the linked source on the same project is the intended way to retain its existing URL; this relies on preserving that project's identity and domain settings. Account permissions, plan capabilities, existing dashboard overrides and live deployment behavior must be checked in the owner's account. They have not been changed or certified by local testing.
