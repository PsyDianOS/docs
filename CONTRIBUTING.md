# Contributing to the PsyDian documentation

Thank you for helping make the PsyDian docs better. Fixes for typos, outdated pages, missing explanations and new guides are all welcome.

This repository follows the [Code of Conduct](https://github.com/PsyDianOS/PsyDian_OS/blob/main/CODE_OF_CONDUCT.md) of the main project.

## Quick fixes

Every page on [psydianos.github.io/docs](https://psydianos.github.io/docs/) has an edit button in the top right. It opens the file on GitHub, where you can change it and open a pull request without cloning anything.

## Larger changes

1. Fork the repository and create a branch, for example `docs/scheduler-design` or `fix/protocol-typo`.
2. Install mdBook once: `cargo install mdbook`.
3. Run `mdbook serve --open` and edit the files under `src/`. The page reloads on every save.
4. Run `mdbook build` before you push. CI runs it too and fails on errors.
5. Open a pull request against `main` and fill in the template.

For a new page, add the Markdown file to the right section folder under `src/` and list it in [src/SUMMARY.md](src/SUMMARY.md). A page that is not in `SUMMARY.md` is not part of the book.

## Layout

| Folder | Put here |
|---|---|
| `src/product/` | Requirements, users, cost, roadmap |
| `src/architecture/` | How PsyDian is designed and why |
| `src/reference/` | Exact formats: the protocol, error codes, log lines |
| `src/engineering/` | Security, testing, CI/CD, traceability |
| `src/project/` | Team and repository conventions |

## Style

- Write plain, direct English. Short sentences, active voice, explain terms the first time you use them.
- Use sentence case for headings in new pages: "High-level design", not "High-Level Design". Many older pages use Title Case; leave their headings as they are unless you are rewriting the page, so pull requests stay focused on content.
- Use relative links between pages, such as `[protocol](../reference/protocol-api.md)`, so they work both on GitHub and on the site.
- Put commands, file names and code in backticks, and longer code in fenced blocks with a language (` ```rust `).
- When the code and a page disagree, the code is right: update the page in the same pull request as the code change if you can.

## Commit messages

Use the conventional style with a short body that explains the change:

```text
docs(protocol): describe the ai_error frame

Explain what changed and why in a few lines.
```

## License

By contributing, you agree that your contribution is licensed under the MIT License or the Apache License 2.0, at the reader's option, the same as the rest of PsyDian.
