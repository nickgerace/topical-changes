# Topical Changes

A [specification](SPECIFICATION.md) for describing changes for humans and agents.

The subject names the domain affected by the change. For example, `feat: add balgruuf server` and
`fix: crash loop in balgruuf` would become `balgruuf: add base contents` and
`balgruuf: fix crash loop`. This lets the human or agent focus on the affected domain without
having to classify the change as a feature or a bug. This is especially helpful for stack-based
development in monorepos.

## Example

```text
balgruuf: add base integration test suite

The original balgruuf server was hand tested with the "proventus"
harness. Now that it uses `cargo nextest` natively, we can introduce a
base set of integration tests ported from the original design.
```

## Implementations

In [`implementations/`](./implementations), there is a `bash` script for validating a given change
on macOS and Linux. It checks the current change using `jj` when available and falls back to using
`git`. The `git` fallback requires version `>=2.30`.

```bash
./implementations/validate.sh
```

It takes an optional positional argument for a revision. Without a provided revision, the current
change is selected.

```bash
./implementations/validate.sh <revision>
```

## Specification Version

The specification is currently a work-in-progress and is unreleased. Releases will likely follow the
[CalVer](https://calver.org/) format.
