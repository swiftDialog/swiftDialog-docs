# Japanese (ja) translation notes

## Style decisions

- **Register:** polite です/ます form throughout.
- Default button labels stay in English ("OK", "Cancel", "More Information"): the app has no Japanese localisation, so that's what a Japanese Mac shows. The buttons themselves can be named in Japanese (「詳細情報」ボタン).

## Notes for reviewers

None recorded. The Japanese pages were translated before this file existed.

From a structural cleanup, 2026-12-01 (found while applying French review feedback; same causes in every language):

- Stray `]` after links and links missing their `[` were fixed by script and by hand, using the English page as reference. Link text on edited lines was kept as the translation had it, except where it had been merged into surrounding text; a reviewer may want to read the showcase page again.
- Code that had been translated because the English used indented code blocks is restored: `operation/authorization` (`dialog --key "password"`, `unset`, `echo -n`), `operation/builtin-variables` (example command; the variable list is now a table), `advanced/presentation` (debug output), `advanced/window-size` (style list now a bullet list).
- `examples/demo-scripts` links now point to github.com/swiftDialog/demo.
- `advanced/info-box` and `advanced/notifications` had the model's apology text ("申し訳ありませんが…") in place of an image's alt text; replaced with "スクリーンショット". Headings on `basic-use/icon` end with "。", which is unusual for headings.

## Reviewer feedback

None yet.
