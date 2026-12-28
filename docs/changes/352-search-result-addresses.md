# SearchDialog opens only web addresses (#352)

Release: patch

| File                                           | Change                                                                                                              |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `src/components/search/search-dialog.tsx`      | A content result is resolved first; only http, https and in-app addresses are opened, any other scheme does nothing |
| `src/components/search/search-dialog.test.tsx` | Refused and working addresses                                                                                       |
| `docs/layout.md`, `docs/ui-components.md`      | Say so                                                                                                              |
| `delivery/`                                    | Regenerated                                                                                                         |
