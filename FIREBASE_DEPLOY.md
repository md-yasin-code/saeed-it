# Firebase Hosting connection and deployment

This repository is prepared for a **manual** Firebase Hosting deployment. Pushing to GitHub does not publish to the live site, and the workflow deliberately has no automatic push trigger.

## Before connecting or deploying

1. Open the existing Firebase project that currently serves the live SAEED IT website.
2. In Firebase Console → Hosting, verify the exact Hosting site whose domain is currently in use (for example, `saeed-it.web.app`). Do not create a replacement project or a new Hosting site just to deploy this repository.
3. Confirm the Firebase project ID and the Hosting site ID. A `.web.app` hostname can be a Hosting site ID and should not be guessed from the repository name.
4. Confirm that this repository's root `index.html` is the version you intend to publish. A Hosting deployment replaces the files served by the selected site; it does not merge the old and new website files.

## GitHub Actions secrets

In GitHub → Settings → Secrets and variables → Actions, add:

- `FIREBASE_PROJECT_ID`: the exact project ID shown in Firebase project settings.
- `FIREBASE_SERVICE_ACCOUNT`: the JSON key for a service account with permission to deploy Firebase Hosting to that project. Keep this secret in GitHub; never commit it or paste it into chat.

The current workflow deploys to the project's **default Firebase Hosting site**. If the existing domain is attached to a non-default/multi-site Hosting site, stop before running it; configure an explicit Hosting target/site mapping first. Do not deploy until the selected target is confirmed to serve the intended existing domain.

## Publish

After the project, Hosting site, and secrets have been verified:

1. Open GitHub → Actions → **Deploy to Firebase Hosting**.
2. Select **Run workflow**.
3. Check the live-deploy confirmation box and run it.
4. Wait for the workflow to finish successfully.
5. Verify the existing domain, homepage, navigation, contact links, CSS, JavaScript, robots.txt, and sitemap.xml.

The workflow is manual-only and requires an explicit confirmation so a routine GitHub push cannot unexpectedly replace the live website.
