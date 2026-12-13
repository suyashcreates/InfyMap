# InfyMap hosting guide

This portable copy includes the full application, all local assets and both test programs. It needs no build step, API key, package install or backend. Make changes in `dist/`, which contains the editable JavaScript, CSS and HTML. Keep that directory in Git.

## Before sharing

The current hosted copy is private. Its sign-in protection belongs to the host. This export has no login. The package includes induction slides, campus contact extensions, and supplied map screenshots. Check that these materials can be shared with your intended audience before uploading them to a public repo or host. A private repository alone does not ensure a private Pages site.

Live positioning requires HTTPS or localhost, browser location permission and a device that provides location. Satellite tiles and gallery photos use external services. The supplied map images, local fonts, dining slides and campus data are packaged here. Check walking paths and access rules on campus before relying on route estimates.

## Preview on Windows

1. Extract the ZIP. Open the directory containing this guide and the `dist` folder.
2. Open PowerShell in that directory. With Python installed, run the following command.

```powershell
py -m http.server 8000 --bind 127.0.0.1
```

3. Visit [http://localhost:8000/](http://localhost:8000/) and try searching for GEC 2. Stop the server with Ctrl+C. On macOS or Linux, use `python3` in place of `py`.

## Upload to GitHub

Create an empty repository without adding a README or license. To use the web uploader, upload the extracted project contents with `index.html`, `dist/`, and this guide at the repository root. The ZIP itself is only for transfer.

Alternatively, open a terminal in the extracted project directory. Replace YOUR-USERNAME and the repository name in the remote URL before you run the commands.

```sh
git init -b main
git add .
git commit -m "Add InfyMap campus navigation"
git remote add origin https://github.com/YOUR-USERNAME/InfyMap.git
git push -u origin main
```

## Publish

- **GitHub Pages** — In Settings → Pages, select Deploy from a branch. Choose `main` and `/ (root)`, then save. Use the URL GitHub displays after deployment. The root entry page forwards to `dist/` and preserves shared route and place links.
- **Other static hosts** — Leave the build command empty, set the publish or output directory to `dist`, and enable HTTPS. If the host accepts a folder upload, choose `dist`. For a campus-only audience, choose a host with access controls and configure them before sharing.

## Verify

Open the deployed URL in a phone browser. Check the map, select a place, test a walk preview and try sharing a link. On campus, choose Start live walk and allow location access. End the walk when finished.

With a modern version of Node.js installed, run both checks from the project root.

```sh
node test.cjs
node gps-test.cjs
```

The tests cover route calculations and simulated location updates. They cannot verify actual GPS reception or path access.

[GitHub Pages publishing guidance](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [Browser geolocation requirements](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation/watchPosition)
