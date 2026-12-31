# Topical Changes

[![Topical Changes][badge]](SPECIFICATION.md)

[badge]:
  https://forthebadge.com/api/badges/generate?primaryLabel=Topical+Changes&primaryBGColor=%23232136&primaryTextColor=%23e0def4&secondaryLabel=UNRELEASED&secondaryBGColor=%233e8fb0&secondaryTextColor=%23e0def4

A [specification](SPECIFICATION.md) for describing changes for humans and agents.

## Introduction

The subject names the domain affected by the change. For example, `feat: add balgruuf server` and
`fix: crash loop in balgruuf` would become `balgruuf: add base contents` and
`balgruuf: fix crash loop`. This lets the human or agent focus on the affected domain without having
to classify the change as a feature or a bug. This is especially helpful for stack-based development
in monorepos.

## Example

```text
balgruuf: add base integration test suite

The original balgruuf server was hand tested with the "proventus"
harness. Now that it uses `cargo nextest` natively, we can introduce a
base set of integration tests ported from the original design.
```

## Usage

You can download any of the [implementations](implementations/) or the
[specification](SPECIFICATION.md) itself.

```shell
REPO=https://raw.githubusercontent.com/nickgerace/domain-changes

# Download the commitlint implementation
wget "$REPO/main/implementations/commitlint/commitlint.config.mjs"

# Download and set up the bash change checker
wget "$REPO/main/implementations/bash-change-checker/change-checker.sh"
chmod +x change-checker.sh

# Download and setup the bash subjects implementation
wget "$REPO/main/implementations/bash-subject-counter/subject-counter.sh"
chmod +x subject-counter.sh

# Download the specification itself
wget "$REPO/main/SPECIFICATION.md"
```

## Badge

See the [badge document](docs/badge.md) for more information.

## Version

`UNRELEASED`
