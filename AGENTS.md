# Topical Changes

Follow the [specification](SPECIFICATION.md) when describing changes. On macOS and Linux, you can
use `./implementations/bash-validation` to help in checking your work.

## `bash`

Keep `bash` scripts and recipes in the [justfile](justfile) portable across macOS and Linux. For
example, any use of `sed` must work with both BSD and GNU `sed`.
