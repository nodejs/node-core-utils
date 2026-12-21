# Changelog

## [7.10.0](https://github.com/nodejs/node-core-utils/compare/v7.9.2...v7.10.0) (2026-12-21)


### Features

* **ncu-ci:** link failed PRs to GitHub in reports ([#1249](https://github.com/nodejs/node-core-utils/issues/1249)) ([eba25e5](https://github.com/nodejs/node-core-utils/commit/eba25e5c493bd0870bb64084f2f883f9a1816a09))

## [7.9.2](https://github.com/nodejs/node-core-utils/compare/v7.9.1...v7.9.2) (2026-12-17)


### Bug Fixes

* **git-node:** `--markdown` is not a valid changelog-maker flag ([#1277](https://github.com/nodejs/node-core-utils/issues/1277)) ([ee7498c](https://github.com/nodejs/node-core-utils/commit/ee7498ca701e0dc03b2b73fab4b2a1666ddd397b))

## [7.9.1](https://github.com/nodejs/node-core-utils/compare/v7.9.0...v7.9.1) (2026-12-16)


### Bug Fixes

* **git-node:** curate post-release blog post generator ([#1271](https://github.com/nodejs/node-core-utils/issues/1271)) ([be2d93b](https://github.com/nodejs/node-core-utils/commit/be2d93b75e5321b2035c3c0b7c46f12924ea4b55))
* **git-node:** grammar in security release annoucements ([#1268](https://github.com/nodejs/node-core-utils/issues/1268)) ([b4d0766](https://github.com/nodejs/node-core-utils/commit/b4d07665845d487be60a9ead6092bda80a2f1af9))
* **git-node:** remove duplicate CVE check ([#1272](https://github.com/nodejs/node-core-utils/issues/1272)) ([ae94e17](https://github.com/nodejs/node-core-utils/commit/ae94e175e1d4bd65c1660986f1f834c2ee9b5dbb))
* **ncu-config:** switch to `@inquirer/prompts` when available ([#1274](https://github.com/nodejs/node-core-utils/issues/1274)) ([4320791](https://github.com/nodejs/node-core-utils/commit/4320791bff906c2500cf33d7ff34ea9d3b914df3))
* **v8:** fetch crates with remove_vendored_files from crates.io ([#1275](https://github.com/nodejs/node-core-utils/issues/1275)) ([2c8b5bc](https://github.com/nodejs/node-core-utils/commit/2c8b5bc46435f338af1da86ad01138b6dba23232))
* **v8:** search the release line a fix was tagged on ([#1273](https://github.com/nodejs/node-core-utils/issues/1273)) ([2e7f4a0](https://github.com/nodejs/node-core-utils/commit/2e7f4a0ad4f060d3a8aea6a91b5d7213d584a958))

## [7.9.0](https://github.com/nodejs/node-core-utils/compare/v7.8.0...v7.9.0) (2026-11-26)


### Features

* **git-node:** improve UX of updating a release proposal ([#1252](https://github.com/nodejs/node-core-utils/issues/1252)) ([e3d55cf](https://github.com/nodejs/node-core-utils/commit/e3d55cfd30d58dc7c4cee48ad8cd62f7fc39cf49))
* **git-node:** list missing security patches ([#1246](https://github.com/nodejs/node-core-utils/issues/1246)) ([5947986](https://github.com/nodejs/node-core-utils/commit/5947986f5afa7f1080b239f45995ad3cae877fbd))


### Bug Fixes

* **ci:** prevent diagnostic output from escaping code fences ([e05ba26](https://github.com/nodejs/node-core-utils/commit/e05ba261e3262f8e62af169d99dea4508e5a7d71))
* **wpt:** prevent fixture path traversal ([#1234](https://github.com/nodejs/node-core-utils/issues/1234)) ([973c510](https://github.com/nodejs/node-core-utils/commit/973c51044c5a37f155c3db368e6abee9c573fd58))

## [7.8.0](https://github.com/nodejs/node-core-utils/compare/v7.7.0...v7.8.0) (2026-11-13)


### Features

* **git-node:** simplify `security --start` ([#1240](https://github.com/nodejs/node-core-utils/issues/1240)) ([6e65384](https://github.com/nodejs/node-core-utils/commit/6e6538413802ea8eff7ccc9d795c3734dda315bc))


### Bug Fixes

* **v8:** fetch replace_with crates from crates.io ([#1245](https://github.com/nodejs/node-core-utils/issues/1245)) ([5c96089](https://github.com/nodejs/node-core-utils/commit/5c96089295985539981fe10ae9f7377e22964a78))

## [7.7.0](https://github.com/nodejs/node-core-utils/compare/v7.6.0...v7.7.0) (2026-11-07)


### Features

* **security:** add OpenJS CNA credentials and Worker client ([f5cfa2a](https://github.com/nodejs/node-core-utils/commit/f5cfa2adcf4dfbb33b36e534d2dbac54f911d10a))
* **security:** reserve CVEs through the OpenJS CNA in --request-cve ([7769e7d](https://github.com/nodejs/node-core-utils/commit/7769e7df768ee373456fbb94021c144d0edb16b7))
* update LTS transition description ([#1229](https://github.com/nodejs/node-core-utils/issues/1229)) ([30ded7d](https://github.com/nodejs/node-core-utils/commit/30ded7df2159d852427859b107f4206d14fae23a))


### Bug Fixes

* **v8:** keep llvm-libc src/string in V8 updates ([#1242](https://github.com/nodejs/node-core-utils/issues/1242)) ([869e8a3](https://github.com/nodejs/node-core-utils/commit/869e8a369f07ba387125a6d45fdd7df528b46f7f))

## [7.6.0](https://github.com/nodejs/node-core-utils/compare/v7.5.3...v7.6.0) (2026-11-03)


### Features

* **release:** support alpha releases ([#1224](https://github.com/nodejs/node-core-utils/issues/1224)) ([8f02c22](https://github.com/nodejs/node-core-utils/commit/8f02c22c7f3d587986487ba38b00fe1b87ebb147))
* **v8:** add list-patches subcommand to help with v8 major update ([#1235](https://github.com/nodejs/node-core-utils/issues/1235)) ([8a4da1a](https://github.com/nodejs/node-core-utils/commit/8a4da1a34456786a3560b5825563692bb5879a60))

## [7.5.3](https://github.com/nodejs/node-core-utils/compare/v7.5.2...v7.5.3) (2026-10-27)


### Bug Fixes

* ignore check suites superseded by a later run ([#1192](https://github.com/nodejs/node-core-utils/issues/1192)) ([ade9a85](https://github.com/nodejs/node-core-utils/commit/ade9a8597c90f7fef9241e2a7199acf6afad48f6))
* **ncu-ci:** exclude nodejs-private from reports ([#1227](https://github.com/nodejs/node-core-utils/issues/1227)) ([31ac767](https://github.com/nodejs/node-core-utils/commit/31ac767aa84a1c2769b865aa2866053e066fe515))
* **update-v8:** resolve temporal_capi deps in vendored sources ([#1230](https://github.com/nodejs/node-core-utils/issues/1230)) ([0120702](https://github.com/nodejs/node-core-utils/commit/0120702ac8d962980802e40458654fe74cf8ea93))

## [7.5.2](https://github.com/nodejs/node-core-utils/compare/v7.5.1...v7.5.2) (2026-10-21)


### Bug Fixes

* **git-node-vote:** specify GH API version ([#1222](https://github.com/nodejs/node-core-utils/issues/1222)) ([ff0f558](https://github.com/nodejs/node-core-utils/commit/ff0f558535822b3c99ea69bb800455b8a97a0887))
* **v8:** set the V8 version during minor updates ([#1225](https://github.com/nodejs/node-core-utils/issues/1225)) ([9bf563f](https://github.com/nodejs/node-core-utils/commit/9bf563f04d8df15b50f449390d2fb8f880d6d51f))

## [7.5.1](https://github.com/nodejs/node-core-utils/compare/v7.5.0...v7.5.1) (2026-10-15)


### Bug Fixes

* **ncu-ci:** retain `main` in mixed PR target lists ([#1219](https://github.com/nodejs/node-core-utils/issues/1219)) ([bdc212b](https://github.com/nodejs/node-core-utils/commit/bdc212b5f9de47479e74d5b321b88281215d0280))

## [7.5.0](https://github.com/nodejs/node-core-utils/compare/v7.4.1...v7.5.0) (2026-10-15)


### Features

* hide default-branch target and shorten URLs ([f4bd00a](https://github.com/nodejs/node-core-utils/commit/f4bd00a8e622e9b39bf28a72796b5ca83a20be15))
* show PR target branches in CI reports ([a7e84b3](https://github.com/nodejs/node-core-utils/commit/a7e84b3ede9884d58fe4a0bc8bed5a0787f70124))


### Bug Fixes

* correct text of warning message ([8cc3608](https://github.com/nodejs/node-core-utils/commit/8cc36089792c2deb9f90c88b7cf267425c4b1963))

## [7.4.1](https://github.com/nodejs/node-core-utils/compare/v7.4.0...v7.4.1) (2026-10-05)


### Bug Fixes

* **v8:** concatenate adjacent strings in V8 DEPS files ([#1212](https://github.com/nodejs/node-core-utils/issues/1212)) ([69bd53c](https://github.com/nodejs/node-core-utils/commit/69bd53cc7eb5d95859a78bd006973b85d7ea683f))

## [7.4.0](https://github.com/nodejs/node-core-utils/compare/v7.3.1...v7.4.0) (2026-09-25)


### Features

* add ncu-ci available ([fd6b826](https://github.com/nodejs/node-core-utils/commit/fd6b82641c439bedae5233fc375b394c63d86561))
* add ncu-ci workload ([e2fc177](https://github.com/nodejs/node-core-utils/commit/e2fc1773f3b200ffb090f27b11fc361fd5dea7b8))
* recover CI resumes through eligible ancestors ([8addd1e](https://github.com/nodejs/node-core-utils/commit/8addd1e7da05ed13800a4ec07c3ae091d3a07b67))
* show failures that prevent CI resumes ([db7a98b](https://github.com/nodejs/node-core-utils/commit/db7a98bd8f2ad4d408552e310fac455178f900f0))


### Bug Fixes

* guide CI recovery without bypassing duplicates ([955b7ab](https://github.com/nodejs/node-core-utils/commit/955b7ab424dd03a70fdb2e0b5b8641fa8cd070b7))
* ignore make exit summaries in resume checks ([22ff79b](https://github.com/nodejs/node-core-utils/commit/22ff79b6fb8ff062f36d9376bec8f911fb59c545))

## [7.3.1](https://github.com/nodejs/node-core-utils/compare/v7.3.0...v7.3.1) (2026-09-24)


### Bug Fixes

* handle unexported Jenkins resume actions ([#1201](https://github.com/nodejs/node-core-utils/issues/1201)) ([42c89be](https://github.com/nodejs/node-core-utils/commit/42c89be54c29f09a1b1dfce5653a651706946f7a))

## [7.3.0](https://github.com/nodejs/node-core-utils/compare/v7.2.3...v7.3.0) (2026-09-24)


### Features

* add ncu-ci resume command ([#1187](https://github.com/nodejs/node-core-utils/issues/1187)) ([39774a1](https://github.com/nodejs/node-core-utils/commit/39774a179d6ba55f1e4f74aa502fecd9f72b3290))


### Bug Fixes

* **security:** fetch all pages of triaged reports ([3fc3948](https://github.com/nodejs/node-core-utils/commit/3fc3948b9b13d2d0899454730beb1707aef7d841))
* **security:** preserve existing release branches and staged work ([8e08470](https://github.com/nodejs/node-core-utils/commit/8e0847029cb3a2735e87fe7cd17b8768f9df45fe))
* **security:** refuse to overwrite an existing release draft ([27fd6ee](https://github.com/nodejs/node-core-utils/commit/27fd6eec11c1c5a2397149e106215b02c493e2e1))

## [7.2.3](https://github.com/nodejs/node-core-utils/compare/v7.2.2...v7.2.3) (2026-09-17)


### Bug Fixes

* start CI when the duplicate check cannot query Jenkins ([#1195](https://github.com/nodejs/node-core-utils/issues/1195)) ([a3dc22c](https://github.com/nodejs/node-core-utils/commit/a3dc22cc0451016033c66b08d95d2867db6b67e0))

## [7.2.2](https://github.com/nodejs/node-core-utils/compare/v7.2.1...v7.2.2) (2026-09-15)


### Bug Fixes

* exclude stale matrix runs from CI reports ([#1191](https://github.com/nodejs/node-core-utils/issues/1191)) ([98b8e3b](https://github.com/nodejs/node-core-utils/commit/98b8e3be26228ca845396bfc33eb21ed67196664))
* handle unavailable Jenkins commit build data ([#1193](https://github.com/nodejs/node-core-utils/issues/1193)) ([517f5b8](https://github.com/nodejs/node-core-utils/commit/517f5b874511042e7bcaef95f04bc37923190ce2))
* ignore fully skipped startup failures ([#1170](https://github.com/nodejs/node-core-utils/issues/1170)) ([9f665fa](https://github.com/nodejs/node-core-utils/commit/9f665faa719320adf57f5aae6934cc3e678a601a))

## [7.2.1](https://github.com/nodejs/node-core-utils/compare/v7.2.0...v7.2.1) (2026-09-09)


### Bug Fixes

* **ncu-ci:** `--check-for-duplicates` not properly awaiting a promise ([#1188](https://github.com/nodejs/node-core-utils/issues/1188)) ([949fb8e](https://github.com/nodejs/node-core-utils/commit/949fb8e71408e684a0c190ce9e3f7354dc3905d3))

## [7.2.0](https://github.com/nodejs/node-core-utils/compare/v7.1.0...v7.2.0) (2026-08-25)


### Features

* expose pull request labels in metadata JSON ([297d58f](https://github.com/nodejs/node-core-utils/commit/297d58f3984ad392213b58242c2f628be1935564))


### Bug Fixes

* adjust --cleanup to close PRs ([c53f184](https://github.com/nodejs/node-core-utils/commit/c53f1845876b82c105a18e57c67898ffb3d21c2c))

## [7.1.0](https://github.com/nodejs/node-core-utils/compare/v7.0.3...v7.1.0) (2026-08-10)


### Features

* report GraphQL error details ([d498aa2](https://github.com/nodejs/node-core-utils/commit/d498aa28645583e7b3407d651f4770a69defecaf))


### Bug Fixes

* filter check suites to GitHub Actions ([812f207](https://github.com/nodejs/node-core-utils/commit/812f20732b2623bc41aec749ab5a75a4c066f17d))

## [7.0.3](https://github.com/nodejs/node-core-utils/compare/v7.0.2...v7.0.3) (2026-08-10)


### Bug Fixes

* **git-node:** update regex to support GitHub App installation tokens ([#1156](https://github.com/nodejs/node-core-utils/issues/1156)) ([1baf447](https://github.com/nodejs/node-core-utils/commit/1baf447d5283e4b7e63cb639678fb5f4894ecd91))

## [7.0.2](https://github.com/nodejs/node-core-utils/compare/v7.0.1...v7.0.2) (2026-08-09)


### Performance Improvements

* query CI metadata only for pull request head ([b470600](https://github.com/nodejs/node-core-utils/commit/b470600289e5ecc94c900c06858672a152825805))

## [7.0.1](https://github.com/nodejs/node-core-utils/compare/v7.0.0...v7.0.1) (2026-08-08)


### Bug Fixes

* **build:** retrieve dependency packages for npm bundle ([#1148](https://github.com/nodejs/node-core-utils/issues/1148)) ([4dcb93c](https://github.com/nodejs/node-core-utils/commit/4dcb93c19d5774281fb255376a10b688a20a5dcc))
* remove fast-tracking from code-and-learn ([#1149](https://github.com/nodejs/node-core-utils/issues/1149)) ([8929f69](https://github.com/nodejs/node-core-utils/commit/8929f69b79177ae13b2c3b0cceeb4a169dc90a17))

## [7.0.0](https://github.com/nodejs/node-core-utils/compare/v6.4.0...v7.0.0) (2026-08-07)


### ⚠ BREAKING CHANGES

* remove npm shrinkwrap, bundle package dependencies ([#1135](https://github.com/nodejs/node-core-utils/issues/1135))
* **ncu-ci:** remove `--copy` flag ([#1140](https://github.com/nodejs/node-core-utils/issues/1140))
* remove deprecated get-metadata entrypoint
* **v8:** synchronize Rust crates with major updates ([#1117](https://github.com/nodejs/node-core-utils/issues/1117))
* drop support for Node.js 20 and 25 ([#1072](https://github.com/nodejs/node-core-utils/issues/1072))

### Features

* add confirmation steps to any write operation ([#1092](https://github.com/nodejs/node-core-utils/issues/1092)) ([07d5ba0](https://github.com/nodejs/node-core-utils/commit/07d5ba0c2c2800ebf7cd7f14c826c0a43ca65894))
* add metadata JSON readiness output ([#1113](https://github.com/nodejs/node-core-utils/issues/1113)) ([a22e127](https://github.com/nodejs/node-core-utils/commit/a22e127565e86238cc9d0b378cbbe297cdc58ea6))
* **git-node:** add `git node benchmark` ([#1114](https://github.com/nodejs/node-core-utils/issues/1114)) ([eb405a1](https://github.com/nodejs/node-core-utils/commit/eb405a170d741d5fdb2f7cbc4f7e413ad9570c40))
* **git-node:** add `git node security --apply-patches` ([#1050](https://github.com/nodejs/node-core-utils/issues/1050)) ([bf990ac](https://github.com/nodejs/node-core-utils/commit/bf990ac8fdc9d92567a3b2e084c37051bfcff904))
* **git-node:** select security release PRs from affectedVersions ([#1124](https://github.com/nodejs/node-core-utils/issues/1124)) ([72bf756](https://github.com/nodejs/node-core-utils/commit/72bf75617d38a551788a2540738574524072fc77))
* improve DX of request-cves ([#1120](https://github.com/nodejs/node-core-utils/issues/1120)) ([f2f4ac5](https://github.com/nodejs/node-core-utils/commit/f2f4ac59adba509c18f64276e479ae0f81502138))
* **security:** add include-all report selection mode ([#1111](https://github.com/nodejs/node-core-utils/issues/1111)) ([e4a7c7d](https://github.com/nodejs/node-core-utils/commit/e4a7c7dea4529235ecb8e028377e961d66bab0b7))
* **security:** offer Tuesday release date choices ([#1110](https://github.com/nodejs/node-core-utils/issues/1110)) ([1f46846](https://github.com/nodejs/node-core-utils/commit/1f46846c29b6e21962beb7d15b9f94eb5781c5d3))
* support affectedVersions as object ([#1118](https://github.com/nodejs/node-core-utils/issues/1118)) ([c3b9dc6](https://github.com/nodejs/node-core-utils/commit/c3b9dc659b0433b5d92e3a6bd72ec998a24289fa))
* **v8:** synchronize Rust crates with major updates ([#1117](https://github.com/nodejs/node-core-utils/issues/1117)) ([78e1dbb](https://github.com/nodejs/node-core-utils/commit/78e1dbb7f0c5bddc3db820bd9d0feaa0a3490a9c))


### Bug Fixes

* add announcement ref to top-level vuln json ([#1119](https://github.com/nodejs/node-core-utils/issues/1119)) ([3017208](https://github.com/nodejs/node-core-utils/commit/3017208dc95e56f2381a9a4abf32336942f803c6))
* adjust changelog on security releases ([9ccbe8e](https://github.com/nodejs/node-core-utils/commit/9ccbe8ee3299615c78c7dee461c401f560e53217))
* borrow generateAmendedMessage in CherryPick ([#1125](https://github.com/nodejs/node-core-utils/issues/1125)) ([5b3296a](https://github.com/nodejs/node-core-utils/commit/5b3296a199e94b802c6c9b62bf190a7236378db2))
* cherry-pick the landedCommitSha for security releases ([eabfbde](https://github.com/nodejs/node-core-utils/commit/eabfbde1963c6e436a1149ee002ec1d4ff647b95))
* **git-node:** add missing exit loop condition ([#1101](https://github.com/nodejs/node-core-utils/issues/1101)) ([2d1085f](https://github.com/nodejs/node-core-utils/commit/2d1085f5824c76f9fe7261cefc6ccd74c9ce4035))
* **git-node:** fix security release preparation ([e828716](https://github.com/nodejs/node-core-utils/commit/e828716e04faf33daf3217db8e4b160cbf9411a1))
* **git-node:** fix SSH passphrase input when promoting a release ([#1097](https://github.com/nodejs/node-core-utils/issues/1097)) ([10c6f35](https://github.com/nodejs/node-core-utils/commit/10c6f35d8fde535f676d526c8ffe1eeb35951d9b))
* **git-node:** prefill both patch and minor versions when requesting CVEs ([#1095](https://github.com/nodejs/node-core-utils/issues/1095)) ([0ead0a1](https://github.com/nodejs/node-core-utils/commit/0ead0a1a213fb67a43aec3ba2353613ec718dca3))
* **git-node:** security release preparation should not use staging ([#1096](https://github.com/nodejs/node-core-utils/issues/1096)) ([4ad397f](https://github.com/nodejs/node-core-utils/commit/4ad397f9075cbcf7f741c4990629d1ff223ad5fb))
* handle affectedVersions as object for post-release ([#1122](https://github.com/nodejs/node-core-utils/issues/1122)) ([c263c2a](https://github.com/nodejs/node-core-utils/commit/c263c2ae7d9be82feb79766a89a7bdaf5527b86b))
* remove the separator for dep update ([#1112](https://github.com/nodejs/node-core-utils/issues/1112)) ([67fbf88](https://github.com/nodejs/node-core-utils/commit/67fbf883ad4234626d4ca1c5dd5226b7e663fc0a))
* **v8:** set RUSTC_BOOTSTRAP=1 when using Cargo nightly features ([#1127](https://github.com/nodejs/node-core-utils/issues/1127)) ([828f427](https://github.com/nodejs/node-core-utils/commit/828f4277d1d83dafe6e1849ff10c955d59fa7c6d))
* **wpt:** avoid test/fixtures/wpt/README.md conflicts ([d9fff73](https://github.com/nodejs/node-core-utils/commit/d9fff73877c8cffdfb03b1cd8132bd6c640fc137))


### Miscellaneous Chores

* drop support for Node.js 20 and 25 ([#1072](https://github.com/nodejs/node-core-utils/issues/1072)) ([c564d81](https://github.com/nodejs/node-core-utils/commit/c564d818fb55f7cdd3159708a65584db64fd43b6))
* **ncu-ci:** remove `--copy` flag ([#1140](https://github.com/nodejs/node-core-utils/issues/1140)) ([490362f](https://github.com/nodejs/node-core-utils/commit/490362f8b1e1c29a4a43abbd3cc62df13ce73455))
* remove deprecated get-metadata entrypoint ([438f78d](https://github.com/nodejs/node-core-utils/commit/438f78d1d8bc45e3ccafec4bb4571e1227cb8058))
* remove npm shrinkwrap, bundle package dependencies ([#1135](https://github.com/nodejs/node-core-utils/issues/1135)) ([b7939d2](https://github.com/nodejs/node-core-utils/commit/b7939d2e681a1f0af9f255aec7615b0c60176451))

## [6.4.0](https://github.com/nodejs/node-core-utils/compare/v6.3.3...v6.4.0) (2026-05-13)


### Features

* check for reports without PR_URL on H1 ([#1074](https://github.com/nodejs/node-core-utils/issues/1074)) ([20f60af](https://github.com/nodejs/node-core-utils/commit/20f60af8d8bba56ebaf0bc173957e31633c55cc3))
* **v8:** add llvm-libc to V8 deps ([#1073](https://github.com/nodejs/node-core-utils/issues/1073)) ([54be933](https://github.com/nodejs/node-core-utils/commit/54be933b1a86a123c62e19e907e157cb19c58d10))

## [6.3.3](https://github.com/nodejs/node-core-utils/compare/v6.3.2...v6.3.3) (2026-04-27)


### Bug Fixes

* **git-node:** handle multi-line trailers ([#1062](https://github.com/nodejs/node-core-utils/issues/1062)) ([f131b09](https://github.com/nodejs/node-core-utils/commit/f131b097cf99c27af3c0d3de4a451879aa97a72a))

## [6.3.2](https://github.com/nodejs/node-core-utils/compare/v6.3.1...v6.3.2) (2026-04-14)


### Bug Fixes

* **git-node:** handle single-line commit messages ([#1059](https://github.com/nodejs/node-core-utils/issues/1059)) ([f510b8a](https://github.com/nodejs/node-core-utils/commit/f510b8a2031a89912c5da20dd5b3ab7d0fb6f061))

## [6.3.1](https://github.com/nodejs/node-core-utils/compare/v6.3.0...v6.3.1) (2026-04-11)


### Bug Fixes

* **git-node:** fix handling of existing trailers ([#1056](https://github.com/nodejs/node-core-utils/issues/1056)) ([d958465](https://github.com/nodejs/node-core-utils/commit/d958465c0341dc1e2eb61b93f189ad7234f5e138))

## [6.3.0](https://github.com/nodejs/node-core-utils/compare/v6.2.1...v6.3.0) (2026-03-27)


### Features

* **git-node:** add backport reviewers to metadata ([22f1f71](https://github.com/nodejs/node-core-utils/commit/22f1f7165433fd566fbc2ffec2f70ddd3e970cb5))
* **git-node:** add limited support for cross-repo PRs ([#1043](https://github.com/nodejs/node-core-utils/issues/1043)) ([f70b2f5](https://github.com/nodejs/node-core-utils/commit/f70b2f5a4a455e5fa3f3fcf93e7e292c7f1c29b6))
* **git-node:** do not trust user input metadata ([be846eb](https://github.com/nodejs/node-core-utils/commit/be846eb411ce38eb894a2f73f5f5ee9adb31de8a))
* **git-node:** suggest abort previous session ([#1042](https://github.com/nodejs/node-core-utils/issues/1042)) ([3a427ee](https://github.com/nodejs/node-core-utils/commit/3a427eed683eeec5cb9e951c05e5b40b2463744d))
* **ncu-ci:** add `--check-for-duplicates` flag ([#1035](https://github.com/nodejs/node-core-utils/issues/1035)) ([5a789fd](https://github.com/nodejs/node-core-utils/commit/5a789fd16cb9a2e49ef85090e899570a222cdd8e))


### Bug Fixes

* **git-node:** do not parse `PR-URL` from backport PR description ([8fc91ad](https://github.com/nodejs/node-core-utils/commit/8fc91ad31fc6b13f84d054ae2511c7882e3ae906))
* **git-node:** remove duplicated code in `prepare_release.js` ([#1047](https://github.com/nodejs/node-core-utils/issues/1047)) ([673476f](https://github.com/nodejs/node-core-utils/commit/673476fe4585f1c16ae5cde267bc31083f73495d))
* **git-node:** simplify `vulnerabilities.json` creation, add missing EOL ([#1044](https://github.com/nodejs/node-core-utils/issues/1044)) ([3070852](https://github.com/nodejs/node-core-utils/commit/3070852c189db34ca86f2c7d36a66d1567699d15))
* throw `Error` objects to help with debugging ([#1045](https://github.com/nodejs/node-core-utils/issues/1045)) ([25082a4](https://github.com/nodejs/node-core-utils/commit/25082a4b7daca47396f462e7ccde676c84fb1294))

## [6.2.1](https://github.com/nodejs/node-core-utils/compare/v6.2.0...v6.2.1) (2026-03-20)


### Bug Fixes

* **git-node:** pass `argv` to `LandingSession` constructor ([#1039](https://github.com/nodejs/node-core-utils/issues/1039)) ([8224122](https://github.com/nodejs/node-core-utils/commit/82241222c4b03f4d19b558664a4f7b3a5ad685f6))
* **ncu-config:** allow overriding global encrypted keys with local ones ([#1030](https://github.com/nodejs/node-core-utils/issues/1030)) ([f2f4194](https://github.com/nodejs/node-core-utils/commit/f2f4194b2bc00e4c8a734df74fbf354e80d64bca))

## [6.2.0](https://github.com/nodejs/node-core-utils/compare/v6.1.1...v6.2.0) (2026-03-18)


### Features

* add list detail of failed GHA jobs ([#960](https://github.com/nodejs/node-core-utils/issues/960)) ([19b468a](https://github.com/nodejs/node-core-utils/commit/19b468ad088a8200eabdc94a96f58a6027e2fc11))


### Bug Fixes

* ensure all webcrypto idls are downloaded ([b6ef8b5](https://github.com/nodejs/node-core-utils/commit/b6ef8b543191bc5e0e8ae6b7c0d693670affecf0))
* **git-node:** do not enforce minimum wait time for release proposals ([#1032](https://github.com/nodejs/node-core-utils/issues/1032)) ([4586163](https://github.com/nodejs/node-core-utils/commit/45861633306db130a587174d6abda676694f1447))
* **git-node:** promoting a release using only PR number ([#1028](https://github.com/nodejs/node-core-utils/issues/1028)) ([37604ef](https://github.com/nodejs/node-core-utils/commit/37604ef61465a614f2a645e170db57d6a041eb34))
* **git-node:** use stash and detached head for release operations ([#1033](https://github.com/nodejs/node-core-utils/issues/1033)) ([21fe473](https://github.com/nodejs/node-core-utils/commit/21fe4732ba20cf57332341941de448a93d107319))
* improve --request-cve ([#1037](https://github.com/nodejs/node-core-utils/issues/1037)) ([cc7645f](https://github.com/nodejs/node-core-utils/commit/cc7645fa3d24f4dc941c40004231848241d8dfc6))

## [6.1.1](https://github.com/nodejs/node-core-utils/compare/v6.1.0...v6.1.1) (2026-01-05)


### Bug Fixes

* **auth:** validation of H1 tokens ([#1026](https://github.com/nodejs/node-core-utils/issues/1026)) ([2cc0b13](https://github.com/nodejs/node-core-utils/commit/2cc0b130f0b64dd7644c22c03a38c6ff6c180229))

## [6.1.0](https://github.com/nodejs/node-core-utils/compare/v6.0.0...v6.1.0) (2026-01-02)


### Features

* automatically include cveId trailling ([#1022](https://github.com/nodejs/node-core-utils/issues/1022)) ([89df053](https://github.com/nodejs/node-core-utils/commit/89df0538426b32826db9f8e39a3d1f687d42abaa))


### Bug Fixes

* improve suggestion next patch or next minor version ([#1014](https://github.com/nodejs/node-core-utils/issues/1014)) ([f15adf9](https://github.com/nodejs/node-core-utils/commit/f15adf903d91213e0042bdc108ddd8dab356769a))

## [6.0.0](https://github.com/nodejs/node-core-utils/compare/v5.16.2...v6.0.0) (2025-12-21)


### ⚠ BREAKING CHANGES

* drop Node.js 18.x from supported engines ([#988](https://github.com/nodejs/node-core-utils/issues/988))

### Features

* **git-node:** enhance remote configuration error message ([#965](https://github.com/nodejs/node-core-utils/issues/965)) ([ea17768](https://github.com/nodejs/node-core-utils/commit/ea17768bc3d3aec853e698beaecc8d97da298d65))
* **git-node:** verify tag with official keyring ([#989](https://github.com/nodejs/node-core-utils/issues/989)) ([48a418b](https://github.com/nodejs/node-core-utils/commit/48a418b1eee227096be438c38759c96b843b8bb8))
* **ncu-config:** add support for partially encrypted config files ([#1004](https://github.com/nodejs/node-core-utils/issues/1004)) ([7342aff](https://github.com/nodejs/node-core-utils/commit/7342affa6402a5f10130c0f486b5e1b08a4b3919))
* **v8:** add command to sync V8 deps ([#1016](https://github.com/nodejs/node-core-utils/issues/1016)) ([aadc4fc](https://github.com/nodejs/node-core-utils/commit/aadc4fcb9c8d889424ddf51bd38a0dca1a8ec375))


### Bug Fixes

* **git-node:** clarify remote configuration error message ([#1001](https://github.com/nodejs/node-core-utils/issues/1001)) ([8746db3](https://github.com/nodejs/node-core-utils/commit/8746db3aca61587a41de221f6bd6ae554c71f1fe))
* **git-node:** harmonize time left error messages ([#1007](https://github.com/nodejs/node-core-utils/issues/1007)) ([d5a488f](https://github.com/nodejs/node-core-utils/commit/d5a488f78bc5e143813251ae132e2c71aa79384f))
* **git-node:** include full URL in suggested `gh` command ([#1002](https://github.com/nodejs/node-core-utils/issues/1002)) ([caee3c5](https://github.com/nodejs/node-core-utils/commit/caee3c5f9dda188d62f24d0533882ce52c60dd16))
* **ncu-config:** do not override encrypted values silently ([#1006](https://github.com/nodejs/node-core-utils/issues/1006)) ([5d72b3e](https://github.com/nodejs/node-core-utils/commit/5d72b3e51b281e0300039e0824efe8251efce6f6))
* remove stack traces from non-debug output ([#990](https://github.com/nodejs/node-core-utils/issues/990)) ([687217f](https://github.com/nodejs/node-core-utils/commit/687217f7867add49f8be8461cf0a85fc9364dda0))
* spawning of `gpg` to read config ([#991](https://github.com/nodejs/node-core-utils/issues/991)) ([100c694](https://github.com/nodejs/node-core-utils/commit/100c6946b167ab7b035db929f779274b79e07694))


### Miscellaneous Chores

* drop Node.js 18.x from supported engines ([#988](https://github.com/nodejs/node-core-utils/issues/988)) ([f8371dd](https://github.com/nodejs/node-core-utils/commit/f8371dde2d8c78b50c272c8f41dedbca7b54f57c))

## [5.16.2](https://github.com/nodejs/node-core-utils/compare/v5.16.1...v5.16.2) (2025-10-12)


### Bug Fixes

* add warning before spawning `gpg` ([#986](https://github.com/nodejs/node-core-utils/issues/986)) ([00b57d3](https://github.com/nodejs/node-core-utils/commit/00b57d3d6a8c304ff17220549d86809037572b0b))
* **git-node:** improve release tag signature verification ([#969](https://github.com/nodejs/node-core-utils/issues/969)) ([0c85d44](https://github.com/nodejs/node-core-utils/commit/0c85d44bc4f81a838775961670f8cbda86c7283c))
* **package:** include shrinkwrap file in published package ([#982](https://github.com/nodejs/node-core-utils/issues/982)) ([c0b801d](https://github.com/nodejs/node-core-utils/commit/c0b801d81462de35a002a997faad105be1e0fe64))

## [5.16.1](https://github.com/nodejs/node-core-utils/compare/v5.16.0...v5.16.1) (2025-09-22)


### Bug Fixes

* **deps:** fix package.json ([#980](https://github.com/nodejs/node-core-utils/issues/980)) ([e41427a](https://github.com/nodejs/node-core-utils/commit/e41427adca0039315580a8be16c711468028f248))
* **docs:** Revise credential storage recommendations in README ([#979](https://github.com/nodejs/node-core-utils/issues/979)) ([cc50ceb](https://github.com/nodejs/node-core-utils/commit/cc50cebeac457b080642c201567cf2724daa5aca))

## [5.16.0](https://github.com/nodejs/node-core-utils/compare/v5.15.0...v5.16.0) (2025-09-18)


### Features

* comment on build and docker-node issue on cleanup ([#973](https://github.com/nodejs/node-core-utils/issues/973)) ([0f925ad](https://github.com/nodejs/node-core-utils/commit/0f925ad49c11d1b4ab334a00e73a3c0bbe2561f1))
* **deps:** use shrinkwrap instead of package lock ([#976](https://github.com/nodejs/node-core-utils/issues/976)) ([c6ae8a4](https://github.com/nodejs/node-core-utils/commit/c6ae8a4e4b2ed38fc5d0cc72c6c67dae5c5b6e6b))


### Bug Fixes

* **deps:** update installation process for local development ([#975](https://github.com/nodejs/node-core-utils/issues/975)) ([440f3f6](https://github.com/nodejs/node-core-utils/commit/440f3f697b15e80ade5bd4398c3b4bd66884e7a9))
* **ncu-config:** support encrypted config in ncu-config ([#964](https://github.com/nodejs/node-core-utils/issues/964)) ([c6cfc55](https://github.com/nodejs/node-core-utils/commit/c6cfc5526a4cd29af881382b1598c15d3cbbddc3))

## [5.15.0](https://github.com/nodejs/node-core-utils/compare/v5.14.1...v5.15.0) (2025-08-08)


### Features

* add patchedVersions on --request-cve ([#956](https://github.com/nodejs/node-core-utils/issues/956)) ([0bafa24](https://github.com/nodejs/node-core-utils/commit/0bafa24deb0cb451c6dae44d3193c212fd03cb4d))
* add support for PGP encrypted config files ([#683](https://github.com/nodejs/node-core-utils/issues/683)) ([ba44c74](https://github.com/nodejs/node-core-utils/commit/ba44c7423e9dd18ef2af774973b656803da96a72))
* **ncu-ci:** accept URLs in `ncu-ci run` ([#959](https://github.com/nodejs/node-core-utils/issues/959)) ([c08bf62](https://github.com/nodejs/node-core-utils/commit/c08bf621bd67c917eb0f31987d9137936cc0bf28))
* store build and docker issues when --notify-pre-release ([#957](https://github.com/nodejs/node-core-utils/issues/957)) ([a9d4268](https://github.com/nodejs/node-core-utils/commit/a9d42689c214dd03091f5b79d5098fdacec1ef7f))
* update announcement link on --pre-release ([#954](https://github.com/nodejs/node-core-utils/issues/954)) ([7a1c5d3](https://github.com/nodejs/node-core-utils/commit/7a1c5d313da1137e6fbb9b48753e0cac29d230f7))


### Bug Fixes

* **git-node:** pass `-S` flag directly to Caritat ([#958](https://github.com/nodejs/node-core-utils/issues/958)) ([7cf0213](https://github.com/nodejs/node-core-utils/commit/7cf02138428b61219d389ae786af394e75634028))

## [5.14.1](https://github.com/nodejs/node-core-utils/compare/v5.14.0...v5.14.1) (2025-07-11)


### Bug Fixes

* **debug:** add HTTP status to verbose log ([#948](https://github.com/nodejs/node-core-utils/issues/948)) ([a7d21f7](https://github.com/nodejs/node-core-utils/commit/a7d21f7d15c0a7e7c67c47d9b70004b009ad613a))
* **git-node:** correctly pass value from `ReleasePreparation` to `CherryPick` ([#953](https://github.com/nodejs/node-core-utils/issues/953)) ([1263d0f](https://github.com/nodejs/node-core-utils/commit/1263d0f07457d6c8f9f9720caa24227a2ba66621))
* **git-node:** output vote keyPart to stdout, not stderr ([#941](https://github.com/nodejs/node-core-utils/issues/941)) ([7aaae02](https://github.com/nodejs/node-core-utils/commit/7aaae0263cc6dda228a168cc0a6b01a6d59be329))

## [5.14.0](https://github.com/nodejs/node-core-utils/compare/v5.13.0...v5.14.0) (2025-05-26)


### Features

* **git-node:** add support for promoting several releases at once ([#935](https://github.com/nodejs/node-core-utils/issues/935)) ([4399cf0](https://github.com/nodejs/node-core-utils/commit/4399cf0e4f8effd8a657ca6868d6476eb6c4e202))
* **git-node:** rebase staging commits after promoting a release ([#934](https://github.com/nodejs/node-core-utils/issues/934)) ([197134f](https://github.com/nodejs/node-core-utils/commit/197134f4cd2f48beb072a13d763649ac363797f2))


### Bug Fixes

* auto-push git node --security ([#931](https://github.com/nodejs/node-core-utils/issues/931)) ([0b3d22d](https://github.com/nodejs/node-core-utils/commit/0b3d22d2ba14907642b338e0e7e1144ce3847c97))
* **git-node:** batch requests in wpt ([#813](https://github.com/nodejs/node-core-utils/issues/813)) ([ce893fc](https://github.com/nodejs/node-core-utils/commit/ce893fc1f2048ab67547f60ddf00739fa7dca963))
* mention CI green on security --cleanup ([#932](https://github.com/nodejs/node-core-utils/issues/932)) ([52994d8](https://github.com/nodejs/node-core-utils/commit/52994d85903775669260d7b73876fa8b32915c6f))
* **ncu-ci:** do not document `--certify-safe` as positional ([#929](https://github.com/nodejs/node-core-utils/issues/929)) ([09fce0e](https://github.com/nodejs/node-core-utils/commit/09fce0ec61f53141a41e9a6b750d7cb60ab018fe))
* **ncu-ci:** pass `COMMIT_SHA_CHECK` to V8 CI ([#928](https://github.com/nodejs/node-core-utils/issues/928)) ([259da2a](https://github.com/nodejs/node-core-utils/commit/259da2a709f68cc8e7fa7b7b4266d36f174bc9f8))
* prepare interfaces updater for updated webcrypto ([#927](https://github.com/nodejs/node-core-utils/issues/927)) ([db407a9](https://github.com/nodejs/node-core-utils/commit/db407a9eccd378e47ea9664970c0123adf261838))

## [5.13.0](https://github.com/nodejs/node-core-utils/compare/v5.12.2...v5.13.0) (2025-05-01)


### Features

* **git-node:** auto-unshallow shallow clones ([#918](https://github.com/nodejs/node-core-utils/issues/918)) ([7bf2350](https://github.com/nodejs/node-core-utils/commit/7bf2350bbf54a363978a1eaac2ae99d6e557e0d6))
* **v8:** add dragonbox to V8 deps ([#925](https://github.com/nodejs/node-core-utils/issues/925)) ([1bcdb81](https://github.com/nodejs/node-core-utils/commit/1bcdb81c095a661c8a843156ba803c283d2ac311))

## [5.12.2](https://github.com/nodejs/node-core-utils/compare/v5.12.1...v5.12.2) (2025-04-01)


### Bug Fixes

* **ncu-ci:** fetch commits instead of PR metadata ([#915](https://github.com/nodejs/node-core-utils/issues/915)) ([af52aa3](https://github.com/nodejs/node-core-utils/commit/af52aa3fa4ff3b5ef7573340ac38716aca77218c))

## [5.12.1](https://github.com/nodejs/node-core-utils/compare/v5.12.0...v5.12.1) (2025-03-28)


### Bug Fixes

* **git-node:** retrieve reviewed commit info ([#912](https://github.com/nodejs/node-core-utils/issues/912)) ([32e18c8](https://github.com/nodejs/node-core-utils/commit/32e18c8e2b1c723ae2dcc78ace79cafd122844cb))

## [5.12.0](https://github.com/nodejs/node-core-utils/compare/v5.11.0...v5.12.0) (2025-03-28)


### Features

* **ncu-ci:** pass `COMMIT_SHA_CHECK` via `--certify-safe` ([#911](https://github.com/nodejs/node-core-utils/issues/911)) ([646e7e2](https://github.com/nodejs/node-core-utils/commit/646e7e2dae01676b3f5f65120c86da4eeb3e8386))


### Bug Fixes

* adjust release commit message to messageonly on sec release ([c408dd9](https://github.com/nodejs/node-core-utils/commit/c408dd92eaf90fd83ed766c02cdd45bad9301c7e))
* **git-node:** allow security release promotion ([#900](https://github.com/nodejs/node-core-utils/issues/900)) ([4a03216](https://github.com/nodejs/node-core-utils/commit/4a03216a2fffad7ec352bf977a89759c7deba5af))
* **git-node:** check the tag signature and not the commit one ([#907](https://github.com/nodejs/node-core-utils/issues/907)) ([f6dda1c](https://github.com/nodejs/node-core-utils/commit/f6dda1c002f4ec437b3b6e069883941ef43a9d7a))
* **git-node:** do not rely on commit date ([#911](https://github.com/nodejs/node-core-utils/issues/911)) ([cdf482f](https://github.com/nodejs/node-core-utils/commit/cdf482f3eb96396f500844a9acff3e25dbdf739e))
* **git-node:** prepare_release resilient checkout ([#882](https://github.com/nodejs/node-core-utils/issues/882)) ([5ac7927](https://github.com/nodejs/node-core-utils/commit/5ac79276237182a9ca6b602cbe5ccfce7d85b601))
* use messageonly type when notable-changes sec release ([a21f963](https://github.com/nodejs/node-core-utils/commit/a21f9635e63524a12309f9fa91026078b9a5c67b))

## [5.11.0](https://github.com/nodejs/node-core-utils/compare/v5.10.0...v5.11.0) (2025-01-29)


### Features

* **v8:** add simdutf to V8 deps ([#903](https://github.com/nodejs/node-core-utils/issues/903)) ([8dd1e6c](https://github.com/nodejs/node-core-utils/commit/8dd1e6c313f3917be19aa021d197253f7b0b1dc9))


### Bug Fixes

* **git-node:** adjust `security --cleanup` ([#901](https://github.com/nodejs/node-core-utils/issues/901)) ([3cb5255](https://github.com/nodejs/node-core-utils/commit/3cb52551396ca5b00da94b9e2e7f1cae01264c9c))
* handle UNKNOWN status and lint fix ([#892](https://github.com/nodejs/node-core-utils/issues/892)) ([cce9b81](https://github.com/nodejs/node-core-utils/commit/cce9b81a617ec9f23764904a01a4c821e4cb096a))

## [5.10.0](https://github.com/nodejs/node-core-utils/compare/v5.9.0...v5.10.0) (2025-01-20)


### Features

* **v8:** add highway to V8 deps ([#898](https://github.com/nodejs/node-core-utils/issues/898)) ([11d166b](https://github.com/nodejs/node-core-utils/commit/11d166be323c0f773d39828269dbf182f025c252))


### Bug Fixes

* fix post-release dependency updates generation ([#896](https://github.com/nodejs/node-core-utils/issues/896)) ([69e7bfa](https://github.com/nodejs/node-core-utils/commit/69e7bfaf8353f036dcfcbd3eacd9d4e6a56779b5))
* update dependencies ([#894](https://github.com/nodejs/node-core-utils/issues/894)) ([ea47a00](https://github.com/nodejs/node-core-utils/commit/ea47a00c127f3f3c279bfb8ffe0127885f491e93))
* use vulnerability as folder for post-release announcement ([#895](https://github.com/nodejs/node-core-utils/issues/895)) ([841e3e8](https://github.com/nodejs/node-core-utils/commit/841e3e8df7cc41942cdd83e354da3f04a30728f7))

## [5.9.0](https://github.com/nodejs/node-core-utils/compare/v5.8.0...v5.9.0) (2025-01-15)


### Features

* **git-node:** verify tag signature during release promotion ([#879](https://github.com/nodejs/node-core-utils/issues/879)) ([4bd6820](https://github.com/nodejs/node-core-utils/commit/4bd6820800ef0fbb8c3edd0a9d3bf04f10ae5d8b))
* update changelog-maker to a CVE-ID support ([#890](https://github.com/nodejs/node-core-utils/issues/890)) ([6eb25bd](https://github.com/nodejs/node-core-utils/commit/6eb25bdba30b5c35ef9d60ded4d7b3cc83426070))


### Bug Fixes

* add line break when updating banner ([#886](https://github.com/nodejs/node-core-utils/issues/886)) ([8d75721](https://github.com/nodejs/node-core-utils/commit/8d7572140bcddf415f254fde3195fe88c863b518))
* adjust base branch when prepare --security release ([#889](https://github.com/nodejs/node-core-utils/issues/889)) ([8788be2](https://github.com/nodejs/node-core-utils/commit/8788be25fa40f2e6d9bb80e7e23f9ba8d0052b1e))
* adjust cve request generation ([#888](https://github.com/nodejs/node-core-utils/issues/888)) ([d86c059](https://github.com/nodejs/node-core-utils/commit/d86c059346ebd24192f1277014335d68018e0c6b))
* sort impacted versions DESC ([#885](https://github.com/nodejs/node-core-utils/issues/885)) ([8438ab7](https://github.com/nodejs/node-core-utils/commit/8438ab74ae3930e23e06e654d5588f90aad15dfb))
* use vulnerability folder for sec announcements ([#887](https://github.com/nodejs/node-core-utils/issues/887)) ([170e4b0](https://github.com/nodejs/node-core-utils/commit/170e4b0bf898f1fcab33814ce8cd1b179f08d9d1))

## [5.8.0](https://github.com/nodejs/node-core-utils/compare/v5.7.0...v5.8.0) (2024-12-03)


### Features

* support nodejs org folder on post-release ([#878](https://github.com/nodejs/node-core-utils/issues/878)) ([5fe1456](https://github.com/nodejs/node-core-utils/commit/5fe1456718d3e5f019f53f73d9af9c7ccdd3405c))
* use nodejs.org folder a base for --pre-release ([#874](https://github.com/nodejs/node-core-utils/issues/874)) ([121dfc8](https://github.com/nodejs/node-core-utils/commit/121dfc87435b6a64501ad785825a3fa18adff390))


### Bug Fixes

* **git-node:** support on shallow clones ([#876](https://github.com/nodejs/node-core-utils/issues/876)) ([eddb205](https://github.com/nodejs/node-core-utils/commit/eddb20554fc73c07be141d932838ae41e5ebe506))

## [5.7.0](https://github.com/nodejs/node-core-utils/compare/v5.6.0...v5.7.0) (2024-11-19)


### Features

* **git-node:** add release promotion step ([#835](https://github.com/nodejs/node-core-utils/issues/835)) ([dfa9c92](https://github.com/nodejs/node-core-utils/commit/dfa9c9201366e9f025034cd40cb5ec9a8968dc9e))
* **git-node:** prompt before attempting branch-diff ([#869](https://github.com/nodejs/node-core-utils/issues/869)) ([391487b](https://github.com/nodejs/node-core-utils/commit/391487bb977fe122d322637c21c6f7ee8881f6b4))
* **git-node:** use a single `git push` command ([#870](https://github.com/nodejs/node-core-utils/issues/870)) ([82527ad](https://github.com/nodejs/node-core-utils/commit/82527ad29271b9a07d58bffa6bb48c77127a089a))
* **git-v8:** preserve original author when backporting ([#872](https://github.com/nodejs/node-core-utils/issues/872)) ([4eaad65](https://github.com/nodejs/node-core-utils/commit/4eaad654126a6ea7f4c7e684b8e04f9d94ae8d08))


### Bug Fixes

* **git-node:** do not assume release commit will conflict ([#871](https://github.com/nodejs/node-core-utils/issues/871)) ([ec6c6cb](https://github.com/nodejs/node-core-utils/commit/ec6c6cbf23d90738e4e73a17c245d24ac331de7d))
* **git-node:** followup fix for supported wpt jsons ([#855](https://github.com/nodejs/node-core-utils/issues/855)) ([7822d08](https://github.com/nodejs/node-core-utils/commit/7822d08b3c91bdc2d2859d111bef28ac17448da6))

## [5.6.0](https://github.com/nodejs/node-core-utils/compare/v5.5.1...v5.6.0) (2024-11-08)


### Features

* add --yes option to git node release ([#862](https://github.com/nodejs/node-core-utils/issues/862)) ([964aa53](https://github.com/nodejs/node-core-utils/commit/964aa537e7e54c45d06c362e7d61e0e6d227b85f))
* **git-node:** add `--releaseDate` to `git node release` ([#863](https://github.com/nodejs/node-core-utils/issues/863)) ([48cbfd6](https://github.com/nodejs/node-core-utils/commit/48cbfd6b2dc74ae83359e74160502e0e15f3d2a9))


### Bug Fixes

* default answers in release --prepare ([#864](https://github.com/nodejs/node-core-utils/issues/864)) ([9a40d21](https://github.com/nodejs/node-core-utils/commit/9a40d21b51e4dddc7a6865569239eb5faf755706))
* handle errors on H1 fetch reports ([#858](https://github.com/nodejs/node-core-utils/issues/858)) ([1f6bcf6](https://github.com/nodejs/node-core-utils/commit/1f6bcf693d6117c8a2d9ec372268635ceb453701))
* **v8:** mark boolean CLI options as such ([#861](https://github.com/nodejs/node-core-utils/issues/861)) ([c953d93](https://github.com/nodejs/node-core-utils/commit/c953d93523cf2d88686e076f9abd4b661a9e8b0d))

## [5.5.1](https://github.com/nodejs/node-core-utils/compare/v5.5.0...v5.5.1) (2024-09-26)


### Bug Fixes

* **git-node:** ignore all non-gha nodes when checking for GitHub CI ([#857](https://github.com/nodejs/node-core-utils/issues/857)) ([342ff5b](https://github.com/nodejs/node-core-utils/commit/342ff5baddbccd12d605547e718cec7508a50280))
* **ncu-ci:** fix cache and stats option, and use tmpdir for cache ([#849](https://github.com/nodejs/node-core-utils/issues/849)) ([aa25318](https://github.com/nodejs/node-core-utils/commit/aa25318cd46e3698f59da59bf8e1ed6809da5ada))
* **v8:** handle error in git apply ([#851](https://github.com/nodejs/node-core-utils/issues/851)) ([11d0a04](https://github.com/nodejs/node-core-utils/commit/11d0a04aa08a221b400515801a99702c339fd832))

## [5.5.0](https://github.com/nodejs/node-core-utils/compare/v5.4.0...v5.5.0) (2024-09-01)


### Features

* add git node security --cleanup ([#833](https://github.com/nodejs/node-core-utils/issues/833)) ([871a16f](https://github.com/nodejs/node-core-utils/commit/871a16f7968d112468f751ab019ca575151745d2))
* add warning when fail on all platforms ([#843](https://github.com/nodejs/node-core-utils/issues/843)) ([4f7ec3e](https://github.com/nodejs/node-core-utils/commit/4f7ec3e7923592dbfef32206bf1c2b21a36e15dd))
* **git-node:** auto-fetch comparison branch when preparing release ([#846](https://github.com/nodejs/node-core-utils/issues/846)) ([a8529ed](https://github.com/nodejs/node-core-utils/commit/a8529edaab765e293965054b7027774a3f4938f2))
* **git-node:** auto-fetch latest release tag when preparing release ([#842](https://github.com/nodejs/node-core-utils/issues/842)) ([15ae401](https://github.com/nodejs/node-core-utils/commit/15ae4013b2cbf56ec7f3356d8a8bb682ceef29c3))
* update next-security-release folder on cleanup ([#840](https://github.com/nodejs/node-core-utils/issues/840)) ([f420432](https://github.com/nodejs/node-core-utils/commit/f420432c6cbdba51da734276d20f73c75728b409))
* **v8:** add fast_float to V8 deps ([#844](https://github.com/nodejs/node-core-utils/issues/844)) ([4e8ec9c](https://github.com/nodejs/node-core-utils/commit/4e8ec9c072283c8cb31155c66815027ed82fa210))


### Bug Fixes

* landing session on different repo/org ([#847](https://github.com/nodejs/node-core-utils/issues/847)) ([7734954](https://github.com/nodejs/node-core-utils/commit/77349540beee5c8d8808f5783e72e106b02f113b))

## [5.4.0](https://github.com/nodejs/node-core-utils/compare/v5.3.1...v5.4.0) (2024-08-07)


### Features

* use sec release template in PR description ([#832](https://github.com/nodejs/node-core-utils/issues/832)) ([25ea992](https://github.com/nodejs/node-core-utils/commit/25ea9923c6cff813766678332130a8c4fdf93edb))


### Bug Fixes

* **git-node:** ignore codecov check suite ([#838](https://github.com/nodejs/node-core-utils/issues/838)) ([d796dd5](https://github.com/nodejs/node-core-utils/commit/d796dd5eac383177624a2c4b9284770c99ec3968))
* handle dependencies empty on sec release blog ([#828](https://github.com/nodejs/node-core-utils/issues/828)) ([987aaca](https://github.com/nodejs/node-core-utils/commit/987aacaded33e94548cb22904c7fb828fd73e804))
* listr overriding parent task ([#836](https://github.com/nodejs/node-core-utils/issues/836)) ([88c31eb](https://github.com/nodejs/node-core-utils/commit/88c31eb6bbea0ec44797c7287bafad2678d5ea46))

## [5.3.1](https://github.com/nodejs/node-core-utils/compare/v5.3.0...v5.3.1) (2024-07-03)


### Bug Fixes

* adjust --post-release description ([#825](https://github.com/nodejs/node-core-utils/issues/825)) ([5dd6614](https://github.com/nodejs/node-core-utils/commit/5dd66140c6c3880c8f185482f33f76b4b244b5fe))
* fix --notify-pre-release ([a5750fa](https://github.com/nodejs/node-core-utils/commit/a5750fad3552094ac9580203afc33229e93f2f09))
* remove post-release checks ([#826](https://github.com/nodejs/node-core-utils/issues/826)) ([30b816b](https://github.com/nodejs/node-core-utils/commit/30b816bf9ebf6848ac30bec7b645254604dc7f94))

## [5.3.0](https://github.com/nodejs/node-core-utils/compare/v5.2.1...v5.3.0) (2024-06-24)


### Features

* security post release blogpost ([#785](https://github.com/nodejs/node-core-utils/issues/785)) ([9104079](https://github.com/nodejs/node-core-utils/commit/9104079bd4bffab678a85e9764941429c9504c65))


### Bug Fixes

* adjust pre-release description ([#822](https://github.com/nodejs/node-core-utils/issues/822)) ([723cd7f](https://github.com/nodejs/node-core-utils/commit/723cd7f1f5607b36972236ec31a46f8c04610a8e))

## [5.2.1](https://github.com/nodejs/node-core-utils/compare/v5.2.0...v5.2.1) (2024-06-19)


### Bug Fixes

* use correct memory address to override ([#820](https://github.com/nodejs/node-core-utils/issues/820)) ([581312e](https://github.com/nodejs/node-core-utils/commit/581312e97bd86d761cad0509f5c009b40aabba00))

## [5.2.0](https://github.com/nodejs/node-core-utils/compare/v5.1.0...v5.2.0) (2024-06-14)


### Features

* add EOL warning to pre sec release template ([#816](https://github.com/nodejs/node-core-utils/issues/816)) ([e3e19b3](https://github.com/nodejs/node-core-utils/commit/e3e19b355e60d6763ec3e651f66b0b0bde14da1b))
* add git node security --sync ([#818](https://github.com/nodejs/node-core-utils/issues/818)) ([f4c586e](https://github.com/nodejs/node-core-utils/commit/f4c586e6db44a8f52c20f877189d8167d8d634c8))
* add PR_URL to vuln.json and fetch from H1 ([#815](https://github.com/nodejs/node-core-utils/issues/815)) ([c4e7c03](https://github.com/nodejs/node-core-utils/commit/c4e7c03cc6499fe9a37cadb1154dd57ea573abe7))


### Bug Fixes

* **vote:** improve UX when posting comment fails ([#814](https://github.com/nodejs/node-core-utils/issues/814)) ([615fbac](https://github.com/nodejs/node-core-utils/commit/615fbaca87e42dab6f4d84fe77c2b99f82527498))

## [5.1.0](https://github.com/nodejs/node-core-utils/compare/v5.0.2...v5.1.0) (2024-05-22)


### Features

* **ncu-ci:** check for `request-ci` label ([#806](https://github.com/nodejs/node-core-utils/issues/806)) ([6cc2b1a](https://github.com/nodejs/node-core-utils/commit/6cc2b1ab0b436b77baf0d4cd5b22f5a15e692018))


### Bug Fixes

* **v8:** do not ignore failures when running git ([#809](https://github.com/nodejs/node-core-utils/issues/809)) ([9f8df53](https://github.com/nodejs/node-core-utils/commit/9f8df538547e6ef3b14ed3dc27ed357bc060a813))

## [5.0.2](https://github.com/nodejs/node-core-utils/compare/v5.0.1...v5.0.2) (2024-05-11)


### Bug Fixes

* define a fallback editor ([#802](https://github.com/nodejs/node-core-utils/issues/802)) ([86e61f4](https://github.com/nodejs/node-core-utils/commit/86e61f4057d03f6467e91cfc9fc42bb92e341ca3))
* **v8:** remove trace_event starting with 12.6 ([#807](https://github.com/nodejs/node-core-utils/issues/807)) ([b30988a](https://github.com/nodejs/node-core-utils/commit/b30988ac0e106cb264ca0d4b3c4540f88169859c))

## [5.0.1](https://github.com/nodejs/node-core-utils/compare/v5.0.0...v5.0.1) (2024-04-24)


### Bug Fixes

* **ncu-ci:** fix missing `await` causing all CI requests to be rejected ([#799](https://github.com/nodejs/node-core-utils/issues/799)) ([7fc2f9d](https://github.com/nodejs/node-core-utils/commit/7fc2f9de22532381ebbbdb0373f876ccdb859920))

## [5.0.0](https://github.com/nodejs/node-core-utils/compare/v4.4.0...v5.0.0) (2024-04-24)


### ⚠ BREAKING CHANGES

* **ncu-ci:** require `--certify-safe` flag ([#798](https://github.com/nodejs/node-core-utils/issues/798))

### Features

* add releaseDate to json ([#796](https://github.com/nodejs/node-core-utils/issues/796)) ([b5d99ca](https://github.com/nodejs/node-core-utils/commit/b5d99cac3f98331f3f1c66c2aff1bae24ad15211))
* **ncu-ci:** require `--certify-safe` flag ([#798](https://github.com/nodejs/node-core-utils/issues/798)) ([a5213cd](https://github.com/nodejs/node-core-utils/commit/a5213cde57b62ad5c6abb948415e3f110beaf929))
* prompt dependency updates url in vulnerabilities.json creation ([#788](https://github.com/nodejs/node-core-utils/issues/788)) ([f521793](https://github.com/nodejs/node-core-utils/commit/f52179315be36040266736907cd76275c4db031d))
* request cve automatically ([#777](https://github.com/nodejs/node-core-utils/issues/777)) ([8a04848](https://github.com/nodejs/node-core-utils/commit/8a048483b23c509e2d12afd1b1975f23fd647046))

## [4.4.0](https://github.com/nodejs/node-core-utils/compare/v4.3.0...v4.4.0) (2024-04-03)


### Features

* add link to title and to json ([#781](https://github.com/nodejs/node-core-utils/issues/781)) ([2d4fced](https://github.com/nodejs/node-core-utils/commit/2d4fced8b5c102c1e6ab94ae51efa1b3fb5e9d14))
* add report to vulnerabilities.json ([#783](https://github.com/nodejs/node-core-utils/issues/783)) ([9a8605e](https://github.com/nodejs/node-core-utils/commit/9a8605ee6f9a67e0f34b09832888a35beb0aa035))
* add reporter username to vulnerability ([#782](https://github.com/nodejs/node-core-utils/issues/782)) ([ec9faa8](https://github.com/nodejs/node-core-utils/commit/ec9faa8a40db4e89361175b2dc52a3176caa845c))
* add vulnerability vector string to json ([#780](https://github.com/nodejs/node-core-utils/issues/780)) ([f52c4fd](https://github.com/nodejs/node-core-utils/commit/f52c4fdd91c96738aa60b15e4850c7a3accf124e))
* automate announcements for pre release ([#786](https://github.com/nodejs/node-core-utils/issues/786)) ([e76affd](https://github.com/nodejs/node-core-utils/commit/e76affd02599eb219700a29a1277e103566d31c3))
* automate pre-release blogpost creation ([#773](https://github.com/nodejs/node-core-utils/issues/773)) ([b70e636](https://github.com/nodejs/node-core-utils/commit/b70e6368307156b4386129a30e07519aa5957eb3))
* fetch template directly from nodejs/node ([#787](https://github.com/nodejs/node-core-utils/issues/787)) ([fbdd466](https://github.com/nodejs/node-core-utils/commit/fbdd466b61fa4f4faab0a37f7b00f57f3d026b9c))
* remove report from vulnerabilities.json ([#784](https://github.com/nodejs/node-core-utils/issues/784)) ([648918b](https://github.com/nodejs/node-core-utils/commit/648918bf8de40b15338396e26dc9c9a84eba0fdd))
* update security release date ([#772](https://github.com/nodejs/node-core-utils/issues/772)) ([a0867a1](https://github.com/nodejs/node-core-utils/commit/a0867a1e4a5d581cc8e02f8b39d6508afb3593a0))


### Bug Fixes

* add team mention when notifying ([#793](https://github.com/nodejs/node-core-utils/issues/793)) ([02f30aa](https://github.com/nodejs/node-core-utils/commit/02f30aa177dc2373f5a8aa630dbd91feae1a4736))
* adjust pre-sec-release template lint ([#792](https://github.com/nodejs/node-core-utils/issues/792)) ([84597ad](https://github.com/nodejs/node-core-utils/commit/84597ad647422599e688631e81fa5260cb53591e))
* handle when remote is ssh ([#778](https://github.com/nodejs/node-core-utils/issues/778)) ([ee681c6](https://github.com/nodejs/node-core-utils/commit/ee681c6428d44798d63c964b0699fb37f1daee14))
* pre-release crashing on missing vulnerability rating ([#790](https://github.com/nodejs/node-core-utils/issues/790)) ([bfababb](https://github.com/nodejs/node-core-utils/commit/bfababb9ffdce246f9378f8e215b42981a567740))
* remove double space on title ([#791](https://github.com/nodejs/node-core-utils/issues/791)) ([fdf413e](https://github.com/nodejs/node-core-utils/commit/fdf413e95350ae5fc74ad50fd6440525f8cc2015))

## [4.3.0](https://github.com/nodejs/node-core-utils/compare/v4.2.3...v4.3.0) (2024-03-05)


### Features

* add fp16 to V8 deps ([#775](https://github.com/nodejs/node-core-utils/issues/775)) ([bf307d8](https://github.com/nodejs/node-core-utils/commit/bf307d8c40a902a6a20718c4a4324768d45b69d7))
* automate security release issue creation ([#771](https://github.com/nodejs/node-core-utils/issues/771)) ([7f89da3](https://github.com/nodejs/node-core-utils/commit/7f89da3b984a48188f801aa254d591e296076c2b))


### Bug Fixes

* **doc:** update npm shield ([#768](https://github.com/nodejs/node-core-utils/issues/768)) ([502cc6d](https://github.com/nodejs/node-core-utils/commit/502cc6deaa2f2f607a726c3f4c521bb40ca0c9e9))
* sync next-security-release template ([#770](https://github.com/nodejs/node-core-utils/issues/770)) ([bd87b37](https://github.com/nodejs/node-core-utils/commit/bd87b370dfff7823c88460848a6437300f8899e5))

## [4.2.3](https://github.com/nodejs/node-core-utils/compare/v4.2.2...v4.2.3) (2024-01-02)


### Bug Fixes

* handle when report severity is not set ([#765](https://github.com/nodejs/node-core-utils/issues/765)) ([67fedf9](https://github.com/nodejs/node-core-utils/commit/67fedf9df7058c9293b7c409c28d4da3018a4b59))

## [4.2.2](https://github.com/nodejs/node-core-utils/compare/v4.2.1...v4.2.2) (2023-12-08)


### Bug Fixes

* **ci:** use shell expansion to run test files ([#761](https://github.com/nodejs/node-core-utils/issues/761)) ([dbd8c65](https://github.com/nodejs/node-core-utils/commit/dbd8c65f4e2baaaa648cbb99cafade85f8ebf1a2))
* **node:** do not trust commiter date ([#758](https://github.com/nodejs/node-core-utils/issues/758)) ([5968486](https://github.com/nodejs/node-core-utils/commit/59684864693aa5dfe659ebcbc63dd5e1979edac0))

## [4.2.1](https://github.com/nodejs/node-core-utils/compare/v4.2.0...v4.2.1) (2023-11-29)


### Bug Fixes

* **v8:** clone V8 repository when it's not present ([#756](https://github.com/nodejs/node-core-utils/issues/756)) ([38a577d](https://github.com/nodejs/node-core-utils/commit/38a577d9d30f908ff738bbb3930e53633b10b448))

## [4.2.0](https://github.com/nodejs/node-core-utils/compare/v4.1.0...v4.2.0) (2023-11-15)


### Features

* add Abseil to V8 deps ([#751](https://github.com/nodejs/node-core-utils/issues/751)) ([5c1cb89](https://github.com/nodejs/node-core-utils/commit/5c1cb8930ce4ace702f1a1c9f3829775b249896a))


### Bug Fixes

* update next-security-release template ([#744](https://github.com/nodejs/node-core-utils/issues/744)) ([e6b8c1d](https://github.com/nodejs/node-core-utils/commit/e6b8c1daf204fe1c5756b62be9f2fcb3a2c30bf0))

## [4.1.0](https://github.com/nodejs/node-core-utils/compare/v4.0.0...v4.1.0) (2023-10-05)


### Features

* add --skip-more-than to ncu-ci to skip real test failures ([77da02c](https://github.com/nodejs/node-core-utils/commit/77da02cb48c7d9e6acc0a104e520bd75477affcb))


### Bug Fixes

* drop invalid link on next-security-release md ([#739](https://github.com/nodejs/node-core-utils/issues/739)) ([8e03d55](https://github.com/nodejs/node-core-utils/commit/8e03d55837ba855138f5e492053547dcb546b21d))
* link to failure console for "Appeared on" in ncu-ci ([90674b5](https://github.com/nodejs/node-core-utils/commit/90674b58f767ac9b498cd2dfd59b279822fa6bc6))

## [4.0.0](https://github.com/nodejs/node-core-utils/compare/v3.5.0...v4.0.0) (2023-09-24)


### ⚠ BREAKING CHANGES

* drop support for Node.js 16.x,17.x and 19.x.
* **git-node:** Old README format is no longer supported
* switch to `@node-core` scope ([#700](https://github.com/nodejs/node-core-utils/issues/700))
* remove unmarked DEP0XXX handler ([#685](https://github.com/nodejs/node-core-utils/issues/685))

### Bug Fixes

* **backport:** add missing space in prompt ([#736](https://github.com/nodejs/node-core-utils/issues/736)) ([17ee594](https://github.com/nodejs/node-core-utils/commit/17ee594a05c0a69bac7c711722fcfbb703027bc4))
* **git-node:** update README parser to account the recent TSC changes ([#688](https://github.com/nodejs/node-core-utils/issues/688)) ([7382454](https://github.com/nodejs/node-core-utils/commit/73824548f0167276aa19d761b132c2aad52cc012))


### Miscellaneous Chores

* remove unmarked DEP0XXX handler ([#685](https://github.com/nodejs/node-core-utils/issues/685)) ([bdb85a9](https://github.com/nodejs/node-core-utils/commit/bdb85a939f1d944f1174985e6dda2b7ecc20e9ad))
* switch to `[@node-core](https://github.com/node-core)` scope ([#700](https://github.com/nodejs/node-core-utils/issues/700)) ([f334713](https://github.com/nodejs/node-core-utils/commit/f3347137adf05a347c5bdde405a9385941d093df))
* update supported Node.js versions ([#733](https://github.com/nodejs/node-core-utils/issues/733)) ([b727af2](https://github.com/nodejs/node-core-utils/commit/b727af26fecd4756d366582378a26ee485348b90))

## [3.5.0](https://github.com/nodejs/node-core-utils/compare/v3.4.2...v3.5.0) (2023-09-24)


### Features

* create git-node security release command ([#715](https://github.com/nodejs/node-core-utils/issues/715)) ([6d68c99](https://github.com/nodejs/node-core-utils/commit/6d68c99f3dd7b90b8de552c3a1f42583e1212459))
* **git-node:** improve backport workflow ([#732](https://github.com/nodejs/node-core-utils/issues/732)) ([be11c08](https://github.com/nodejs/node-core-utils/commit/be11c0840a6e3435b0619b40468cfc830686205e))
* **release:** add skipBranchDiff option ([#724](https://github.com/nodejs/node-core-utils/issues/724)) ([d103f28](https://github.com/nodejs/node-core-utils/commit/d103f281f1d2649627f06b3d52525f9445a6eee6))

## [3.4.2](https://github.com/nodejs/node-core-utils/compare/v3.4.1...v3.4.2) (2023-09-15)


### Bug Fixes

* **v8:** fix `git node v8 backport` ([#728](https://github.com/nodejs/node-core-utils/issues/728)) ([ba4e0c0](https://github.com/nodejs/node-core-utils/commit/ba4e0c0b3238a3747824c905e0fdbf10ac9b6516))

## [3.4.1](https://github.com/nodejs/node-core-utils/compare/v3.4.0...v3.4.1) (2023-09-12)


### Bug Fixes

* **v8:** fix spawning of subprocesses ([#726](https://github.com/nodejs/node-core-utils/issues/726)) ([992f9eb](https://github.com/nodejs/node-core-utils/commit/992f9eb44ac9086e950e11a2e6dc2a7dfa54dd3c))

## [3.4.0](https://github.com/nodejs/node-core-utils/compare/v3.3.0...v3.4.0) (2023-09-04)


### Features

* add autocomplete ([#720](https://github.com/nodejs/node-core-utils/issues/720)) ([6efa5ed](https://github.com/nodejs/node-core-utils/commit/6efa5ed36918dbf77e26015ec301f906473ecaac))
* **git-node:** add `git node vote` ([#704](https://github.com/nodejs/node-core-utils/issues/704)) ([7b9d962](https://github.com/nodejs/node-core-utils/commit/7b9d9622643791062ee161542ebb0a2145f698fa))


### Bug Fixes

* fix security proposal filterLabel ([#717](https://github.com/nodejs/node-core-utils/issues/717)) ([4bf1e32](https://github.com/nodejs/node-core-utils/commit/4bf1e322ee96f6bd5128173ce3338566e5e37e1c))

## [3.3.0](https://github.com/nodejs/node-core-utils/compare/v3.2.1...v3.3.0) (2023-07-13)


### Features

* support security release prepare ([#665](https://github.com/nodejs/node-core-utils/issues/665)) ([bdc9a6b](https://github.com/nodejs/node-core-utils/commit/bdc9a6bbcef523b064d5f04f53f320eb7dd2655d))

## [3.2.1](https://github.com/nodejs/node-core-utils/compare/v3.2.0...v3.2.1) (2023-07-04)


### Bug Fixes

* enforce markdown when generating changelog ([#711](https://github.com/nodejs/node-core-utils/issues/711)) ([80b9550](https://github.com/nodejs/node-core-utils/commit/80b9550c7f3261b07db6add9d95233ae127f86cd))
* update changelog list when preparing release ([#712](https://github.com/nodejs/node-core-utils/issues/712)) ([418f194](https://github.com/nodejs/node-core-utils/commit/418f194d81d4933e1a73de967d4bbc9fa66cfce4))

## [3.2.0](https://github.com/nodejs/node-core-utils/compare/v3.1.0...v3.2.0) (2023-06-26)


### Features

* **git-node:** add support for `amend!` commits ([#710](https://github.com/nodejs/node-core-utils/issues/710)) ([d8ae7c7](https://github.com/nodejs/node-core-utils/commit/d8ae7c76d7dbc6e9e75b9b3521e7c5fab9ee6400))


### Bug Fixes

* **git-node:** properly terminate pr landing sessions ([#708](https://github.com/nodejs/node-core-utils/issues/708)) ([015bf20](https://github.com/nodejs/node-core-utils/commit/015bf203aecb918d9af7949280c9b8c936fef7b7))

## [3.1.0](https://github.com/nodejs/node-core-utils/compare/v3.0.0...v3.1.0) (2023-06-12)


### Features

* **git-node:** add support for the `--gpg-sign` git flag ([#684](https://github.com/nodejs/node-core-utils/issues/684)) ([92d621e](https://github.com/nodejs/node-core-utils/commit/92d621eebc5bd2d9548d9f728ebfb2ac7d64f62c))
* **land:** allow empty commits with fixupAll ([#681](https://github.com/nodejs/node-core-utils/issues/681)) ([e0d6d0d](https://github.com/nodejs/node-core-utils/commit/e0d6d0dea47f594fef7d311501d3719401819fb5))


### Bug Fixes

* accurately define ncu-ci report condition ([#697](https://github.com/nodejs/node-core-utils/issues/697)) ([02a9163](https://github.com/nodejs/node-core-utils/commit/02a91637010fffff1dca46350627cfff4787e8da))
* **pr_checker:** do not count non-approving reviews ([#680](https://github.com/nodejs/node-core-utils/issues/680)) ([b9c443b](https://github.com/nodejs/node-core-utils/commit/b9c443b8b2240a6c6343fa8eb803ce5370118936))
* update maintaining-dependencies.md on major v8 update ([#699](https://github.com/nodejs/node-core-utils/issues/699)) ([a8b1812](https://github.com/nodejs/node-core-utils/commit/a8b181218459652a088f912a94be6c1f05aaf853))
* use correct V8 tag for minor updates ([#695](https://github.com/nodejs/node-core-utils/issues/695)) ([cf03df4](https://github.com/nodejs/node-core-utils/commit/cf03df4a0ef1cd3d4951cf2603b7b01987dd5daa))

## [3.0.0](https://github.com/nodejs/node-core-utils/compare/v2.1.3...v3.0.0) (2023-03-08)


### ⚠ BREAKING CHANGES

* Node.js 14.x is no longer supported.

### Features

* ignore .md files when do `requiresJenkinsRun` check ([#641](https://github.com/nodejs/node-core-utils/issues/641)) ([62f266f](https://github.com/nodejs/node-core-utils/commit/62f266fa685d849ef43943ed0e816fcab4b8affe))


### Bug Fixes

* do not run `git cherry-pick --abort` on failure ([#671](https://github.com/nodejs/node-core-utils/issues/671)) ([1e6f5d3](https://github.com/nodejs/node-core-utils/commit/1e6f5d3cbc7e837f1590122458b15f24ff9b378d))
* switch to undici for requests to fix stream close errors ([#666](https://github.com/nodejs/node-core-utils/issues/666)) ([f759e7a](https://github.com/nodejs/node-core-utils/commit/f759e7a9495bb079abcbbcc5c2df4f311e67b779))
* treat `fast-track` with not enough approvals as non-fatal ([#676](https://github.com/nodejs/node-core-utils/issues/676)) ([b324c99](https://github.com/nodejs/node-core-utils/commit/b324c99bca3a77be9076a208598b34196cf9413b))
* use correct V8 tag for major updates ([#675](https://github.com/nodejs/node-core-utils/issues/675)) ([ebcf18e](https://github.com/nodejs/node-core-utils/commit/ebcf18e402d5a3e647c7eae6fb799f3a049ee244))
* **wpt:** remove stale fixtures before pulling fresh ones ([#679](https://github.com/nodejs/node-core-utils/issues/679)) ([b78efc5](https://github.com/nodejs/node-core-utils/commit/b78efc5199856d11157de45ccb06d2ce34cb2b56))

## [2.1.3](https://github.com/nodejs/node-core-utils/compare/v2.1.2...v2.1.3) (2022-12-06)


### Bug Fixes

* **cli:** handle spinning states ([51a3b24](https://github.com/nodejs/node-core-utils/commit/51a3b24aaeacb5c9b71c94cb8d024b2d2935fa06))

## [2.1.2](https://github.com/nodejs/node-core-utils/compare/v2.1.1...v2.1.2) (2022-11-22)


### Bug Fixes

* use case-insensitive string comparison for fast-track approvals ([#658](https://github.com/nodejs/node-core-utils/issues/658)) ([8ad4b37](https://github.com/nodejs/node-core-utils/commit/8ad4b377c270e8495a8cf8fece1e6a439304e327))
* **v8:** add ittapi as V8 dependency ([#552](https://github.com/nodejs/node-core-utils/issues/552)) ([20713c0](https://github.com/nodejs/node-core-utils/commit/20713c08b4ba7b594b1179bd7e3991f41bd49319))

## [2.1.1](https://github.com/nodejs/node-core-utils/compare/v2.1.0...v2.1.1) (2022-10-27)


### Bug Fixes

* add missing await ([#655](https://github.com/nodejs/node-core-utils/issues/655)) ([7e4dc88](https://github.com/nodejs/node-core-utils/commit/7e4dc886f7b2030457cda5d89bb84759a0012466))

## [2.1.0](https://github.com/nodejs/node-core-utils/compare/v2.0.1...v2.1.0) (2022-10-22)


### Features

* add --since option to ncu-ci ([#649](https://github.com/nodejs/node-core-utils/issues/649)) ([e01ca12](https://github.com/nodejs/node-core-utils/commit/e01ca12368677e1f8f72f97c4170b386cb250fb8))
* add auto run v8 ci ([046bc0d](https://github.com/nodejs/node-core-utils/commit/046bc0dbea44dafdb42f92bc1006d7cdd7a5f286))


### Bug Fixes

* only parse commit messages during git node backport analysis ([#651](https://github.com/nodejs/node-core-utils/issues/651)) ([4e59a64](https://github.com/nodejs/node-core-utils/commit/4e59a647a1ffd87b79ad953936d20de495505bd0))

## [2.0.1](https://github.com/nodejs/node-core-utils/compare/v2.0.0...v2.0.1) (2022-07-31)


### Bug Fixes

* add a specific error message for the commit queue ([#645](https://github.com/nodejs/node-core-utils/issues/645)) ([3d6ece6](https://github.com/nodejs/node-core-utils/commit/3d6ece6e2d25d66be1fcec65eea26ae695f793e8))
* parse ci failure error ([#640](https://github.com/nodejs/node-core-utils/issues/640)) ([0d49eda](https://github.com/nodejs/node-core-utils/commit/0d49edaf6736b393b0597ee67d70381cd5841b40))
* respect existing trailers in commit messages ([#632](https://github.com/nodejs/node-core-utils/issues/632)) ([f442797](https://github.com/nodejs/node-core-utils/commit/f44279701b6a426341e1e665d16e0182a5787336))

## [2.0.0](https://github.com/nodejs/node-core-utils/compare/v1.31.4...v2.0.0) (2022-06-22)


### ⚠ BREAKING CHANGES

* **ci:** Removed support for Node.js 12 and 17.

### Bug Fixes

* broken enquirer in listr2 ([#636](https://github.com/nodejs/node-core-utils/issues/636)) ([460b50d](https://github.com/nodejs/node-core-utils/commit/460b50dcea878a6234021448441395efefaeb2bf))


### Miscellaneous Chores

* **ci:** test on supported Node.js versions ([40a1ee2](https://github.com/nodejs/node-core-utils/commit/40a1ee220b058a1ce2b6e513d75d2a5ea0124633))

### [1.31.4](https://github.com/nodejs/node-core-utils/compare/v1.31.3...v1.31.4) (2022-04-25)


### Bug Fixes

* add trailing line feed to formatted JSON ([#623](https://github.com/nodejs/node-core-utils/issues/623)) ([1bcc72b](https://github.com/nodejs/node-core-utils/commit/1bcc72baa60c8d660f1b493c09017d1da4093b8c))
* check last fast-track request comment ([#606](https://github.com/nodejs/node-core-utils/issues/606)) ([19ddfb6](https://github.com/nodejs/node-core-utils/commit/19ddfb64bf53b0cceab9a4a039fe74af79cdee9d))
* **config:** add file path to error message when parsing fails ([#608](https://github.com/nodejs/node-core-utils/issues/608)) ([7c73862](https://github.com/nodejs/node-core-utils/commit/7c73862b1f2817983d986ae2aaa1c35f57210aa3))
* use res.arrayBuffer() instead of res.buffer() ([#624](https://github.com/nodejs/node-core-utils/issues/624)) ([03b4b70](https://github.com/nodejs/node-core-utils/commit/03b4b704065d5d6b9294cf6913f03de0b8072f92))

### [1.31.3](https://github.com/nodejs/node-core-utils/compare/v1.31.2...v1.31.3) (2022-04-19)


### Bug Fixes

* use `getUrlFromOP()` for `fixes` links ([#614](https://github.com/nodejs/node-core-utils/issues/614)) ([4b0e94b](https://github.com/nodejs/node-core-utils/commit/4b0e94b08a81e98aa04d7912e582f66dc5726b1e))

### [1.31.2](https://github.com/nodejs/node-core-utils/compare/v1.31.1...v1.31.2) (2022-04-08)


### Bug Fixes

* correct username and token validation ([64a977c](https://github.com/nodejs/node-core-utils/commit/64a977c1739be74a0e4b78f2004b43f9ddcb6615))
* update permitted GitHub token characters ([dc3d3ef](https://github.com/nodejs/node-core-utils/commit/dc3d3efb320a838380aef2eb231644036aa015ec))

### [1.31.1](https://www.github.com/nodejs/node-core-utils/compare/v1.31.0...v1.31.1) (2022-03-17)


### Bug Fixes

* comply with markdown style guidelines ([13d7b2d](https://www.github.com/nodejs/node-core-utils/commit/13d7b2dbb174a73f3f32010ab4b7396143bd986e))

## [1.31.0](https://www.github.com/nodejs/node-core-utils/compare/v1.30.1...v1.31.0) (2021-12-21)


### Features

* check fast-track approvals ([#588](https://www.github.com/nodejs/node-core-utils/issues/588)) ([d0215d6](https://www.github.com/nodejs/node-core-utils/commit/d0215d6bdcaa7ec087992dbc29ebcae15e81dff5))


### Bug Fixes

* allow pending dependabot checks in PR checker ([829c68d](https://www.github.com/nodejs/node-core-utils/commit/829c68dbfed0b56a0f56534aa1ca6de5a6289b30))
* fetch first 100 check suites in PR checker ([e98d72e](https://www.github.com/nodejs/node-core-utils/commit/e98d72ef49d32d8b8a0605cce222cb8aaab8c128))

### [1.30.1](https://www.github.com/nodejs/node-core-utils/compare/v1.30.0...v1.30.1) (2021-11-17)


### Bug Fixes

* **deps:** revert to node-fetch ([#595](https://www.github.com/nodejs/node-core-utils/issues/595)) ([e475060](https://www.github.com/nodejs/node-core-utils/commit/e4750602c59ae40c06835a86da92782ff2693ecf))
* fixupAll flag should take precedence over autorebase ([#593](https://www.github.com/nodejs/node-core-utils/issues/593)) ([b62fe29](https://www.github.com/nodejs/node-core-utils/commit/b62fe296a0de54eb55d80992cb2e437448b06732))

## [1.30.0](https://www.github.com/nodejs/node-core-utils/compare/v1.29.1...v1.30.0) (2021-11-08)


### Features

* **land:** avoid landing on the wrong default branch ([#586](https://www.github.com/nodejs/node-core-utils/issues/586)) ([48d4641](https://www.github.com/nodejs/node-core-utils/commit/48d4641ffa9034e37f8d7b7890c6c7c95e14f15d))
* spawn the user's editor to edit commit messages ([811de87](https://www.github.com/nodejs/node-core-utils/commit/811de87206806246a98033c60c5db2557d56da12))
* suggest `gh pr` commands to finish landing ([#583](https://www.github.com/nodejs/node-core-utils/issues/583)) ([25b452d](https://www.github.com/nodejs/node-core-utils/commit/25b452d61c49cf723be5ea2ae3b927b3878ad902))


### Bug Fixes

* add missing new line in changelog ([#591](https://www.github.com/nodejs/node-core-utils/issues/591)) ([e7a95a4](https://www.github.com/nodejs/node-core-utils/commit/e7a95a4ec4b166b9311c673f1d4617da4a13d2bc))
* display the correct amount of remaining time for fast-tracked PRs ([#581](https://www.github.com/nodejs/node-core-utils/issues/581)) ([f28ec2d](https://www.github.com/nodejs/node-core-utils/commit/f28ec2d50ce68965a87ed61182660763bd642543))
* update detection of changelog links ([#587](https://www.github.com/nodejs/node-core-utils/issues/587)) ([4cd1beb](https://www.github.com/nodejs/node-core-utils/commit/4cd1beb07a0a9d44ca1d8dd9708a29929d566956))
* use COMMIT_EDITMSG file name to edit commits ([2a23e37](https://www.github.com/nodejs/node-core-utils/commit/2a23e3734dd3ac2326fee43ac0221924c36d9bf9))

### [1.29.1](https://www.github.com/nodejs/node-core-utils/compare/v1.29.0...v1.29.1) (2021-10-31)


### Bug Fixes

* prepare for one last README change ([#578](https://www.github.com/nodejs/node-core-utils/issues/578)) ([ef1edc7](https://www.github.com/nodejs/node-core-utils/commit/ef1edc78504ad3b26bb1889685f206a9ce575768))

## [1.29.0](https://www.github.com/nodejs/node-core-utils/compare/v1.28.2...v1.29.0) (2021-10-28)


### Features

* **cli:** prompt user when landing PR with several commits ([#572](https://www.github.com/nodejs/node-core-utils/issues/572)) ([89925c3](https://www.github.com/nodejs/node-core-utils/commit/89925c306728ba8147413b0ad622e55a6dd5475e))


### Bug Fixes

* update detection of changelog links ([#573](https://www.github.com/nodejs/node-core-utils/issues/573)) ([44c6fc8](https://www.github.com/nodejs/node-core-utils/commit/44c6fc878178af17def7b0e047fc5b155796f927))
* update detection of changelog links (take 2) ([#575](https://www.github.com/nodejs/node-core-utils/issues/575)) ([e66ba17](https://www.github.com/nodejs/node-core-utils/commit/e66ba171e81d77abcf38adc9f3bca966523e7b19))
* update for recent changelog format change ([#576](https://www.github.com/nodejs/node-core-utils/issues/576)) ([8f1fa9c](https://www.github.com/nodejs/node-core-utils/commit/8f1fa9c47f93c40ce7b80a375940bffcd6eabdf2))
* update proxy-agent to 5.0.0 ([#570](https://www.github.com/nodejs/node-core-utils/issues/570)) ([3091f99](https://www.github.com/nodejs/node-core-utils/commit/3091f99cca1683f29cf5cd4358738338fe013aba))

### [1.28.2](https://www.github.com/nodejs/node-core-utils/compare/v1.28.1...v1.28.2) (2021-10-04)


### Bug Fixes

* **update-v8:** remove abseil-cpp from V8 dependencies ([#567](https://www.github.com/nodejs/node-core-utils/issues/567)) ([8ccf184](https://www.github.com/nodejs/node-core-utils/commit/8ccf184773f660cc1765f26af3103870729cb8b2))

### [1.28.1](https://www.github.com/nodejs/node-core-utils/compare/v1.28.0...v1.28.1) (2021-09-25)


### Bug Fixes

* **update-v8:** add abseil-cpp as a V8 dependency ([#565](https://www.github.com/nodejs/node-core-utils/issues/565)) ([96d46ab](https://www.github.com/nodejs/node-core-utils/commit/96d46ab0322aeea9fbf6dcd7121e8a87505e568c))

## [1.28.0](https://www.github.com/nodejs/node-core-utils/compare/v1.27.2...v1.28.0) (2021-09-20)


### ⚠ BREAKING CHANGES

* **ci:** Removed support for Node.js 10 and 15.

### Features

* prepare ncu for new README format ([#561](https://www.github.com/nodejs/node-core-utils/issues/561)) ([6898338](https://www.github.com/nodejs/node-core-utils/commit/6898338653c6edea657fd7e9a36fb3890fead0e1))


### Bug Fixes

* **cli-separator:** negative value on a long text ([#553](https://www.github.com/nodejs/node-core-utils/issues/553)) ([3e8b07d](https://www.github.com/nodejs/node-core-utils/commit/3e8b07decef270b127b7e2584051b950c686114d))
* **v8:** use V8's main branch ([#555](https://www.github.com/nodejs/node-core-utils/issues/555)) ([241055b](https://www.github.com/nodejs/node-core-utils/commit/241055b22c89b0b89efa9aebb06ea41039eece9d))


### Miscellaneous Chores

* **ci:** test on supported Node.js versions ([dafcdd6](https://www.github.com/nodejs/node-core-utils/commit/dafcdd69fad7e80ca3dea4c6387afe9d504c02c4))
* release 1.28.0 ([0044734](https://www.github.com/nodejs/node-core-utils/commit/00447343615a111a18864e9c7192463b0a38f653))

### [1.27.2](https://www.github.com/nodejs/node-core-utils/compare/v1.27.1...v1.27.2) (2021-07-03)


### Bug Fixes

* **update-v8:** force-add all files after cloning V8 ([#549](https://www.github.com/nodejs/node-core-utils/issues/549)) ([f23ff61](https://www.github.com/nodejs/node-core-utils/commit/f23ff6166bdd774090269352ca9da56132c3d574))

### [1.27.1](https://www.github.com/nodejs/node-core-utils/compare/v1.27.0...v1.27.1) (2021-06-10)


### Bug Fixes

* **pr-checker:** shouldn't fail on SKIPPED ([a578cd7](https://www.github.com/nodejs/node-core-utils/commit/a578cd739b785cdb6ac6c4358dda73d22a7ac690))

## [1.27.0](https://www.github.com/nodejs/node-core-utils/compare/v1.26.0...v1.27.0) (2021-02-26)


### Features

* update CI requirements for landing pull requests ([#533](https://www.github.com/nodejs/node-core-utils/issues/533)) ([ad3c76b](https://www.github.com/nodejs/node-core-utils/commit/ad3c76b3af9e934ff3c3c6b7e44419f518a7bc84))


### Bug Fixes

* **wpt:** download files as buffer instead of text ([#535](https://www.github.com/nodejs/node-core-utils/issues/535)) ([d6fad2a](https://www.github.com/nodejs/node-core-utils/commit/d6fad2a20955a3b7a7eb1626289146609298dabb))
* **wpt:** order version keys alphabetically ([#536](https://www.github.com/nodejs/node-core-utils/issues/536)) ([308982b](https://www.github.com/nodejs/node-core-utils/commit/308982b9cd69c781e4fbd3eb8ed5e68b137a28ca))

## [1.26.0](https://www.github.com/nodejs/node-core-utils/compare/v1.25.0...v1.26.0) (2021-02-08)


### Features

* automate creation of the first LTS release ([#514](https://www.github.com/nodejs/node-core-utils/issues/514)) ([53e68b4](https://www.github.com/nodejs/node-core-utils/commit/53e68b4737c59fae88c740330770f8245bde774b))
* make --checkCI optionable for git-node-land ([#528](https://www.github.com/nodejs/node-core-utils/issues/528)) ([b0be3dd](https://www.github.com/nodejs/node-core-utils/commit/b0be3dd365005236c596396026d8dce9378306a6))


### Bug Fixes

* accommodate case changes in README header ([e8ef932](https://www.github.com/nodejs/node-core-utils/commit/e8ef9329bf3fa23a64915da6d2b3741df5ce6a70))
* fetch most recent 100 commits ([#520](https://www.github.com/nodejs/node-core-utils/issues/520)) ([3c862d1](https://www.github.com/nodejs/node-core-utils/commit/3c862d1d298917287339b0d2d558b522bb2255cf))
* throw on missing info during release prep ([#519](https://www.github.com/nodejs/node-core-utils/issues/519)) ([223d075](https://www.github.com/nodejs/node-core-utils/commit/223d075fc91f421c7f1201b691e9197767b8d465))
* **v8:** correct order of ternary ([#513](https://www.github.com/nodejs/node-core-utils/issues/513)) ([6dab341](https://www.github.com/nodejs/node-core-utils/commit/6dab341314966dea25d277e2bd79ef8d58b4a71b))
* undefined failures & JSON error ([2c0cf83](https://www.github.com/nodejs/node-core-utils/commit/2c0cf834232867e0d0a40cf988ad111dafe17e25))

## [1.25.0](https://www.github.com/nodejs/node-core-utils/compare/v1.24.0...v1.25.0) (2020-09-29)


### Features

* allow to fixup everything into first commit with fixupAll ([4ad4a58](https://www.github.com/nodejs/node-core-utils/commit/4ad4a58a9471d3fd4e27e3b19bae979d91916cef))
* support NCU_VERBOSITY=debug environment variable ([4f84166](https://www.github.com/nodejs/node-core-utils/commit/4f841663818ace8721af1c18212f1f5928e5ce46))


### Bug Fixes

* git node metadata arg passing ([#500](https://www.github.com/nodejs/node-core-utils/issues/500)) ([55c780e](https://www.github.com/nodejs/node-core-utils/commit/55c780e52f03ecf38fc74177f8ee0d1e950ffd8d))
* handle citgm failures better ([#497](https://www.github.com/nodejs/node-core-utils/issues/497)) ([a429893](https://www.github.com/nodejs/node-core-utils/commit/a4298938f84382588db3101dcf611d89f6f0f1e9))

## [1.24.0](https://www.github.com/nodejs/node-core-utils/compare/v1.23.0...v1.24.0) (2020-08-21)


### Features

* check Actions and handle doc-only changes ([855f1d4](https://www.github.com/nodejs/node-core-utils/commit/855f1d46bd70aa54037111138a0d4b7a59f3001b))
* implement autorebase for PRs with multiple commits ([17ea885](https://www.github.com/nodejs/node-core-utils/commit/17ea88569ccae245017f9851f5a6e64b1ca6566c))
* make lint check opt-in ([b567c1e](https://www.github.com/nodejs/node-core-utils/commit/b567c1e57acec50abc12c49f51c93837a7ccd5e4))
* **git-node:** add git-node status ([ebc8fb2](https://www.github.com/nodejs/node-core-utils/commit/ebc8fb2652c9eaef5af556b6be0db089e8f29320))


### Bug Fixes

* allow opt-out of Fixes/Refs metadata ([#474](https://www.github.com/nodejs/node-core-utils/issues/474)) ([df5c572](https://www.github.com/nodejs/node-core-utils/commit/df5c572cded5a1b96da0894d3e3b15019116c594))
* lint during the landing process ([#435](https://www.github.com/nodejs/node-core-utils/issues/435)) ([de6d1e2](https://www.github.com/nodejs/node-core-utils/commit/de6d1e22fb11b344ba581b52627c36a3df910294))
* prevent duplicate and self-refs ([#478](https://www.github.com/nodejs/node-core-utils/issues/478)) ([95300fd](https://www.github.com/nodejs/node-core-utils/commit/95300fdcd98c1a1f5bd5d1f5dcbc8f96922096f8))
* properly handle failure to start CI ([48c306b](https://www.github.com/nodejs/node-core-utils/commit/48c306b4d84aacb799b75eaae1fe304eed0639fd))
* return value for validateLint ([#482](https://www.github.com/nodejs/node-core-utils/issues/482)) ([e379e9f](https://www.github.com/nodejs/node-core-utils/commit/e379e9f94688e38b7da5367eaadcfb7af74609a0))
* **v8:** support non-relative paths in V8 DEPS ([#471](https://www.github.com/nodejs/node-core-utils/issues/471)) ([746e5e5](https://www.github.com/nodejs/node-core-utils/commit/746e5e593a7af2244877cdee5282b9c3a507d2d5))
* repo/path mismatch in v8 update ([#465](https://www.github.com/nodejs/node-core-utils/issues/465)) ([57b7df8](https://www.github.com/nodejs/node-core-utils/commit/57b7df8016a3d1495be4f67fc3cc34db21a2b3a6))
