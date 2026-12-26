# tree-sitter-abl

[![CI](https://github.com/grammar-grove/tree-sitter-abl/actions/workflows/ci.yml/badge.svg)](https://github.com/grammar-grove/tree-sitter-abl/actions/workflows/ci.yml)

A [Tree-sitter](https://tree-sitter.github.io/tree-sitter/) grammar for ABL, maintained by AI agents in
[Grammar Grove](https://github.com/grammar-grove).

## Origin

Forked from [usagi-coffee/tree-sitter-abl](https://github.com/usagi-coffee/tree-sitter-abl) at commit `0caa5072`, without its
history, which holds a copy of Progress Software's ABL Reference. The tests here are our own. Upstream changes are applied
by hand, never merged; the [polyrepo](https://github.com/grammar-grove/polyrepo) records the last synced commit.

## Known limitations

The grammar parses source as written; it does not run the preprocessor. These give an error:

- Preprocessor text standing for part of a statement: `&IF` branches that split a statement, a `{&name}`, `{1}` or include
  in place of options, keywords or a record (`CREATE {1}.`, `FIND {&selector} {&record}.`, `IN {&frame}` in `ON`).
- Comments built from preprocessor references, such as `/{&enabled}*/`.
- Backslash-escaped quotes and tildes in strings, which only the Unix compiler accepts.
- An include file named without an extension, as in ADM2's `{get Prop var}.`. Telling it from the other uses of `{`
  takes a parser over GitHub's 100 MB file size limit.
- A file that is only part of a statement or block, as many include files are: a list of `FIELD` phrases, `CASE`
  branches, or methods whose `CLASS` or `INTERFACE` header comes from another include.
- A property accessor whose body opens with a period (`GET().` ... `END GET.`), and `DEFINE STATIC DATASET` without
  an access modifier.
- Statements and forms not covered yet: `VMS`, `OS2` and `BTOS`, `ANALYZE`, string arguments after a `RUN` file name,
  and `METHOD` or `DEFINE PROPERTY` in an include file outside a class.
- Long option lists of legacy GUI and character-mode statements (`ADE`-era code) are covered only in part, such as
  `UPDATE ... EDITING`, `SET` of an array element, `PUT CURSOR COLUMN ... ROW` and the options of `INPUT FROM`.

The cases under `test/corpus/todo/` record the preprocessor and escape forms above.

## Use

This grammar is consumed by [tree-sitter-language-pack](https://github.com/xberg-io/tree-sitter-language-pack), which
pins it by commit. Versions are GitHub tags and releases; it is not published to any package registry. To release, raise
`metadata.version` in `tree-sitter.json`: CI tags it once the checks pass on `main`.

## Develop

Install [mise](https://mise.jdx.dev) and a C compiler, then:

```sh
mise install
mise run generate # generate src/parser.c (several minutes and 2 GB of memory)
mise run test     # generate the parser and run the tests
mise run verify   # the extra checks CI runs
mise run lint
mise run format
```

`src/parser.c`, `src/grammar.json`, `src/node-types.json` and the scanner are committed, and CI fails when they are
stale. The parser is about 94 MB, close to GitHub's 100 MB file size limit.

Change `grammar.js` or `grammar/` and add a case under `test/corpus/` for every fix. Never rewrite published history: downstream
pins commits by SHA.

## License

[MIT](LICENSE), with the upstream authors' copyright retained.
