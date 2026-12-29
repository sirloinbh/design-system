# Uploads get 10 minutes instead of 30 seconds (#380)

Release: minor

- Issue: [sirloinbh/design-system#380](https://github.com/sirloinbh/design-system/issues/380)
- `requestForm` shared the 30 second limit of JSON requests, which covers sending the body. A 10 MB photo needs about 40 seconds at 2 Mbps, so it failed on every try. Its default is now 10 minutes; `timeoutMs` still sets another limit, and `0` turns it off.
- Chose a fixed limit over one scaled by file size: it is simpler, and a connection that hangs still ends.

## Verification

- A test: an upload still runs after 9 minutes, ends at 10, and keeps to its own `timeoutMs`.
