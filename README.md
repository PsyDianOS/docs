<p align="center">
  <img src="src/images/logo.png" alt="PsyDian logo: a capybara looking up" width="160">
</p>

# PsyDian documentation

[![Docs](https://github.com/PsyDianOS/docs/actions/workflows/docs.yml/badge.svg?branch=main)](https://github.com/PsyDianOS/docs/actions/workflows/docs.yml)
[![License: MIT OR Apache-2.0](https://img.shields.io/badge/license-MIT%20OR%20Apache--2.0-blue)](#license)
[![Discord](https://img.shields.io/badge/chat-on%20Discord-5865F2?logo=discord&logoColor=white)](https://discord.gg/HesMa5hnA3)

Design, architecture and reference documentation for [PsyDian](https://github.com/PsyDianOS/PsyDian_OS), an AI-assisted operating system written in Rust.

**Read it online: [psydianos.github.io/docs](https://psydianos.github.io/docs/)**

## What is in here

| Section | Contents |
|---|---|
| [Product](src/product) | Business and UX requirements, cost analysis, roadmap |
| [Architecture](src/architecture) | Technical requirements, high- and low-level design, data design, GenAI architecture, deployment, architecture decisions |
| [Reference](src/reference) | The kernel to AI Bridge serial protocol, error codes and log format |
| [Engineering](src/engineering) | Security design, testing strategy, CI/CD, requirements traceability |
| [Project](src/project) | Team responsibilities, repository structure, README specification |

The table of contents is [src/SUMMARY.md](src/SUMMARY.md).

## Where things live

| Repository | What belongs there |
|---|---|
| [PsyDianOS/PsyDian_OS](https://github.com/PsyDianOS/PsyDian_OS) | Kernel, AI Bridge, scripts, website, and the README, contributing guide and security policy |
| **PsyDianOS/docs** (this one) | Long-form design and reference documentation |

Bugs in PsyDian itself belong in the [main repository's issues](https://github.com/PsyDianOS/PsyDian_OS/issues). Mistakes or gaps in the documentation belong here.

## Build locally

The site is built with [mdBook](https://rust-lang.github.io/mdBook/), the tool behind the Rust Book.

```bash
cargo install mdbook
mdbook serve --open
```

`mdbook serve` rebuilds and reloads the page every time you save a file.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). In short: one topic per pull request, plain English, and run `mdbook build` before you push. The same [Code of Conduct](https://github.com/PsyDianOS/PsyDian_OS/blob/main/CODE_OF_CONDUCT.md) as the main repository applies. Questions about the docs are welcome in our [Discord server](https://discord.gg/HesMa5hnA3).

## License

Licensed under either of the [MIT License](LICENSE-MIT) or the [Apache License, Version 2.0](LICENSE-APACHE), at your option, the same as PsyDian itself.
