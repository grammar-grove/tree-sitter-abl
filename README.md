# tree-sitter-abl

[![CI](https://github.com/grammar-grove/tree-sitter-abl/actions/workflows/ci.yml/badge.svg)](https://github.com/grammar-grove/tree-sitter-abl/actions/workflows/ci.yml)

A [Tree-sitter](https://tree-sitter.github.io/tree-sitter/) grammar for ABL, maintained by AI agents in
[Grammar Grove](https://github.com/grammar-grove).

## Origin

Forked from [usagi-coffee/tree-sitter-abl](https://github.com/usagi-coffee/tree-sitter-abl) at commit `0caa5072`, without its
history, which holds a copy of Progress Software's ABL Reference. The tests here are our own. Upstream changes are applied
by hand, never merged; the [polyrepo](https://github.com/grammar-grove/polyrepo) records the last synced commit.

## Use

This grammar is consumed by [tree-sitter-language-pack](https://github.com/xberg-io/tree-sitter-language-pack), which
pins it by commit. Versions are GitHub tags and releases; it is not published to any package registry. To release, raise
`metadata.version` in `tree-sitter.json`: CI tags it once the checks pass on `main`.

## Develop

Install [mise](https://mise.jdx.dev) and a C compiler, then:

```sh
mise install
mise run generate # generate src/parser.c (about two minutes and 2 GB of memory)
mise run test     # generate the parser and run the tests
mise run verify   # the extra checks CI runs
mise run lint
mise run format
```

`src/parser.c` is not committed: at about 148 MB it is over GitHub's file size limit. Run `mise run generate` before
compiling the grammar. `src/grammar.json`, `src/node-types.json` and the scanner are committed, and CI fails when they
are stale.

Change `grammar.js` or `grammar/` and add a case under `test/corpus/` for every fix. Never rewrite published history: downstream
pins commits by SHA.

## License

[MIT](LICENSE), with the upstream authors' copyright retained.
