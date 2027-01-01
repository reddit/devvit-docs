# Devvit Docs

## Release changelog checks

Before opening a PR that adds or edits a Devvit SDK release entry:

1. Check `docs/changelog.md` and `versioned_docs/version-<latest>/changelog.md`. The first entry in `versions.json` identifies the latest published docs version for the branch.
2. Confirm both files have the same heading in the form `## Release 0.15.8: Short title`, with the exact SDK version from the release PR. The two leading `#` characters make the entry a second-level heading. Fix missing, mismatched, or duplicate release headings before opening the PR.
3. In a local Docusaurus preview, open `/docs/changelog` and follow the release heading's permalink. Confirm it jumps to the expected release. Include the verified URL fragment in the PR description, or say if the preview check could not run.
