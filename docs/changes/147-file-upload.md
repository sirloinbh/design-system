# #147 Add file upload with a queue and preview

- Issue: [#147](https://github.com/sirloinbh/design-system/issues/147)
- Branch: `feat/147-file-upload`
- Related: epic #120, [Atlas map](../atlas-map.md)
- Release: minor (1.4.0)

## Changes — 2026-12-05

- `src/components/file-upload/upload-files.ts`: `UploadItem`, `validateFiles` (type, size and count rules with a short English reason for each rejection), `matchesAccept`, `formatBytes`.
- `src/components/file-upload/file-upload.tsx`: `FileUpload`, a drop zone that also takes pasted files and has the `FileField` button; accepted files go to `onFiles`, rejected ones are listed (`role="alert"`) and go to `onReject`.
- `src/components/file-upload/upload-queue.tsx`: `UploadQueue`, one row per file with an image preview (object URL released on unmount), size, progress, failure reason, Retry and Remove. The app owns the list and the uploading.
- `image-cropper` stays a skip in the Atlas map (the apps have no cropping need); `file-upload` and `upload-queue` move from build to have.
- Tests, stories `Components/FileUpload`, the "File uploads" section in `docs/ui-components.md`, entries in `docs/ui-spec.md`; `delivery/ui/frontend/` regenerated.

## Verification

- `npm run check`; baselines for the new stories and the docs page from the pinned container.
