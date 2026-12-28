# Changelog

# [5.0.0-alpha.9](https://github.com/tf2pickup-org/tf2pickup/compare/5.0.0-alpha.8...5.0.0-alpha.9) (2026-12-28)

### Bug Fixes

* **games:** set ready-up team size per game ([#1127](https://github.com/tf2pickup-org/tf2pickup/issues/1127)) ([557e153](https://github.com/tf2pickup-org/tf2pickup/commit/557e153f97e3274eed54da789677e89c56d71053))

### Dependencies

* @fastify/multipart to v10.1.10 ([21843bd](https://github.com/tf2pickup-org/tf2pickup/commit/21843bd0003bc804943ce28d0972c7d1f7af997a))
* @fastify/rate-limit to v11.3.1 ([5ecaa25](https://github.com/tf2pickup-org/tf2pickup/commit/5ecaa2577e23d4c06f418e2678b2956d75237577))
* chart.js to v4.6.4 ([e3bba58](https://github.com/tf2pickup-org/tf2pickup/commit/e3bba58cb20c87b5035451e6dd0d25623a86f64f))
* discord.js to v14.29.0 ([3a5687b](https://github.com/tf2pickup-org/tf2pickup/commit/3a5687b469881030cf19b9ff0b56ae4697936ec0))
* es-toolkit to v1.54.0 ([#1116](https://github.com/tf2pickup-org/tf2pickup/issues/1116)) ([59ae1f1](https://github.com/tf2pickup-org/tf2pickup/commit/59ae1f1a89faf23b63db917229b08d43c66d1379))
* fastify to v5.12.10 ([8d907e5](https://github.com/tf2pickup-org/tf2pickup/commit/8d907e57d84f09e6718e58cb0e9ffca7ee5f7b58))
* fastify to v5.12.9 ([091c226](https://github.com/tf2pickup-org/tf2pickup/commit/091c2261f1c27ae30935477626d95c4ec6f7f256))
* marked to v18.4.2 ([dcb25ff](https://github.com/tf2pickup-org/tf2pickup/commit/dcb25ffba23e214f82b9997d272f1ab3e017b893))
* marked to v18.4.4 ([bbaf6ab](https://github.com/tf2pickup-org/tf2pickup/commit/bbaf6abb74badb31f5cda782a6b22a2563408429))
* mongodb to v7.10.1 ([fc25a09](https://github.com/tf2pickup-org/tf2pickup/commit/fc25a09f99f675da26e6ea1c115edf0e09ef53bd))
* mongodb to v8 ([#1126](https://github.com/tf2pickup-org/tf2pickup/issues/1126)) ([2af17ad](https://github.com/tf2pickup-org/tf2pickup/commit/2af17ad34f6b82336c4ec47f7aac97307d62858d))
* opentelemetry-js monorepo ([9352367](https://github.com/tf2pickup-org/tf2pickup/commit/9352367f499d413b9844747e0e49c3b2c95448d5))
* opentelemetry-js-contrib monorepo ([b3552a9](https://github.com/tf2pickup-org/tf2pickup/commit/b3552a9dcce27f029ef3bbeaab0dea414a2e0354))
* postcss to v8.5.35 ([#1115](https://github.com/tf2pickup-org/tf2pickup/issues/1115)) ([83d0a23](https://github.com/tf2pickup-org/tf2pickup/commit/83d0a234edab75932e96eba8d6a7d129b1b2bea5))
* sanitize-html to v2.19.0 ([66fafa1](https://github.com/tf2pickup-org/tf2pickup/commit/66fafa1017149d322cb0c2ddbdc23bf0ee2929a5))
* ws to v8.23.3 ([#1118](https://github.com/tf2pickup-org/tf2pickup/issues/1118)) ([2a6e07d](https://github.com/tf2pickup-org/tf2pickup/commit/2a6e07d2920472e203cb36de433391019df0b760))
* ws to v8.23.4 ([41373b8](https://github.com/tf2pickup-org/tf2pickup/commit/41373b81b3f5283f6f8751f193e88f13d0abb23e))

# [5.0.0-alpha.8](https://github.com/tf2pickup-org/tf2pickup/compare/5.0.0-alpha.7...5.0.0-alpha.8) (2026-12-14)

### Bug Fixes

* **ci:** avoid HTTPS port conflicts and browser network changes during test setup ([#1112](https://github.com/tf2pickup-org/tf2pickup/issues/1112)) ([d451099](https://github.com/tf2pickup-org/tf2pickup/commit/d45109951dfaf4b4ae084c2c65c11ef191a83a2b))
* **games:** resume server configuration across providers after restart ([#1097](https://github.com/tf2pickup-org/tf2pickup/issues/1097)) ([b3ad777](https://github.com/tf2pickup-org/tf2pickup/commit/b3ad77735ad0e20e806785d15321c20daff98479))
* **mumble:** retry game channel cleanup after disconnects ([#1105](https://github.com/tf2pickup-org/tf2pickup/issues/1105)) ([d264f62](https://github.com/tf2pickup-org/tf2pickup/commit/d264f62a8137396db278bb1103d41df72bf07203))
* **navigation:** restore keyboard focus after full-page swaps ([#1106](https://github.com/tf2pickup-org/tf2pickup/issues/1106)) ([c4ade5d](https://github.com/tf2pickup-org/tf2pickup/commit/c4ade5d33a8cd4109629c681fa64a51aba781b4a))
* **players:** count completed games in profile activity ([#1104](https://github.com/tf2pickup-org/tf2pickup/issues/1104)) ([3c917c0](https://github.com/tf2pickup-org/tf2pickup/commit/3c917c00b733667a62259521ade006152fefe5ae))
* **profile:** close the user menu on Escape and restore focus ([#1101](https://github.com/tf2pickup-org/tf2pickup/issues/1101)) ([5322293](https://github.com/tf2pickup-org/tf2pickup/commit/53222931daf53f66696640c420dc31f8eaad833c))
* **queues:** clear stale pre-ready state on draft cancellation ([#1103](https://github.com/tf2pickup-org/tf2pickup/issues/1103)) ([6d92557](https://github.com/tf2pickup-org/tf2pickup/commit/6d92557dc7b86eccae66edb255dcd666a706f72e))
* **queues:** expose the selected map as a pressed button ([#1099](https://github.com/tf2pickup-org/tf2pickup/issues/1099)) ([d5e2921](https://github.com/tf2pickup-org/tf2pickup/commit/d5e2921ba0d2592b00c2e6e6751c62f8f34434e5))
* **queues:** fit captain role names on narrow screens ([#1100](https://github.com/tf2pickup-org/tf2pickup/issues/1100)) ([ec8f1a8](https://github.com/tf2pickup-org/tf2pickup/commit/ec8f1a85ec6c0d98104d93c643c4fafe1023c462))
* **queues:** keep stream names inside narrow cards ([#1095](https://github.com/tf2pickup-org/tf2pickup/issues/1095)) ([11893f0](https://github.com/tf2pickup-org/tf2pickup/commit/11893f07ca8cf40ae65f2a36f3c87a6ae52b854d))
* **queues:** mark captain picks made on timeout ([#1098](https://github.com/tf2pickup-org/tf2pickup/issues/1098)) ([f138cec](https://github.com/tf2pickup-org/tf2pickup/commit/f138cecd635e31ad80282f8054c4854dab11e9fc))
* **queues:** wrap the reroll status on narrow map cards ([#1102](https://github.com/tf2pickup-org/tf2pickup/issues/1102)) ([2870760](https://github.com/tf2pickup-org/tf2pickup/commit/28707600271564630a3139eb96f0317652f16a0b))

### Features

* **games:** offer SDR connect strings for serveme.tf players and spectators ([#1096](https://github.com/tf2pickup-org/tf2pickup/issues/1096)) ([839c0bb](https://github.com/tf2pickup-org/tf2pickup/commit/839c0bb96a5dd4fe72eb32655100e1c2b8153864))

### Dependencies

* @fastify/flash to v6.0.7 ([#1090](https://github.com/tf2pickup-org/tf2pickup/issues/1090)) ([ad67ddb](https://github.com/tf2pickup-org/tf2pickup/commit/ad67ddb3a877df1fcf6d92011346490ecc55d19b))
* @fastify/otel to v1.0.3 ([e182ee0](https://github.com/tf2pickup-org/tf2pickup/commit/e182ee083f1ca02c18258c4c292d31baaee7656e))
* chart.js to v4.6.3 ([#1092](https://github.com/tf2pickup-org/tf2pickup/issues/1092)) ([54b216f](https://github.com/tf2pickup-org/tf2pickup/commit/54b216fc1c6d8c09c83ae31152571312f9d86203))
* form-data to v4.0.7 ([#1107](https://github.com/tf2pickup-org/tf2pickup/issues/1107)) ([be9dbca](https://github.com/tf2pickup-org/tf2pickup/commit/be9dbcafac52302b319949de1d40e1fe5bd91782))
* marked to v18.4.1 ([4d9f511](https://github.com/tf2pickup-org/tf2pickup/commit/4d9f511a3b7a6f7a7fc0d033f5baa344271a5874))
* ws to v8.23.2 ([ae069ee](https://github.com/tf2pickup-org/tf2pickup/commit/ae069ee9e146304f3db8df2f9c328066e75bba37))

# [5.0.0-alpha.7](https://github.com/tf2pickup-org/tf2pickup/compare/5.0.0-alpha.6...5.0.0-alpha.7) (2026-12-10)

### Bug Fixes

* **html:** keep the snackbar readable at phone width ([#1074](https://github.com/tf2pickup-org/tf2pickup/issues/1074)) ([ab2dafb](https://github.com/tf2pickup-org/tf2pickup/commit/ab2dafbd9bf2801e21f3176e358fcb92257ccf79))
* **logs:** stop logging the full game object ([#1086](https://github.com/tf2pickup-org/tf2pickup/issues/1086)) ([eb00907](https://github.com/tf2pickup-org/tf2pickup/commit/eb009077c05cb076b52dbadf32105eaa186dd172))
* **players:** match stat tile colors to the design ([#1075](https://github.com/tf2pickup-org/tf2pickup/issues/1075)) ([3c9b7d3](https://github.com/tf2pickup-org/tf2pickup/commit/3c9b7d37d64848cb4add87243eda1358d270e170))
* **players:** restyle the add ban/chat mute form ([#1077](https://github.com/tf2pickup-org/tf2pickup/issues/1077)) ([3a5dfac](https://github.com/tf2pickup-org/tf2pickup/commit/3a5dfaca0b00c2a773bc88549d0340f5ab8a96df))
* **players:** store profile stats on the player so the stats tab loads fast ([#1081](https://github.com/tf2pickup-org/tf2pickup/issues/1081)) ([28bbfce](https://github.com/tf2pickup-org/tf2pickup/commit/28bbfce7851cfaa7efcc7cd1a97a36c7ccfa5f83))
* **queues:** center the mobile queue counters ([#1073](https://github.com/tf2pickup-org/tf2pickup/issues/1073)) ([9471d2c](https://github.com/tf2pickup-org/tf2pickup/commit/9471d2c0f13e05e9a2f4e895042406c1204370fe))
* **queues:** keep captain sign-up pool size stable ([#1078](https://github.com/tf2pickup-org/tf2pickup/issues/1078)) ([7a19293](https://github.com/tf2pickup-org/tf2pickup/commit/7a19293cf944d3648db4241e012c5800790fc4a8))

### Features

* add robots.txt ([#1076](https://github.com/tf2pickup-org/tf2pickup/issues/1076)) ([b2f0fe4](https://github.com/tf2pickup-org/tf2pickup/commit/b2f0fe4d337c6804dad0f97bc92afd95e6be691b))
* **queues:** add a draft start delay to captain queues ([#1087](https://github.com/tf2pickup-org/tf2pickup/issues/1087)) ([1715a04](https://github.com/tf2pickup-org/tf2pickup/commit/1715a046bbc9f302ece3a82b31e431715c94cc1b))

### Dependencies

* @fastify/helmet to v13.2.1 ([673f148](https://github.com/tf2pickup-org/tf2pickup/commit/673f14849a9ed54a6ac07572c32b2a62c6c7672a))
* @fastify/request-context to v7.0.6 ([#1084](https://github.com/tf2pickup-org/tf2pickup/issues/1084)) ([1ec8590](https://github.com/tf2pickup-org/tf2pickup/commit/1ec85900ab56c8dcb26787056d38f6f48cf91490))
* @fastify/websocket to v11.3.8 ([5f051cc](https://github.com/tf2pickup-org/tf2pickup/commit/5f051ccd006bd0f63d48ea2578cd07168d472121))
* marked to v18.4.0 ([4d3c762](https://github.com/tf2pickup-org/tf2pickup/commit/4d3c7623a116889578d963cc771c2d59dd37b68b))
* mongodb to v7.10.0 ([62cfa17](https://github.com/tf2pickup-org/tf2pickup/commit/62cfa17dbe45201746a6c04eb352eb6b4a9ab937))
* opentelemetry-js monorepo ([2b88d16](https://github.com/tf2pickup-org/tf2pickup/commit/2b88d16f517bed65f7476b5a9e45616e12f06b01))
* opentelemetry-js-contrib monorepo ([90bd20c](https://github.com/tf2pickup-org/tf2pickup/commit/90bd20c97f8fe897d3304b046393a85d537fdcc6))

# [5.0.0-alpha.6](https://github.com/tf2pickup-org/tf2pickup/compare/5.0.0-alpha.5...5.0.0-alpha.6) (2026-12-03)

### Bug Fixes

* **chat:** keep live messages around midnight when they arrive out of order ([#1061](https://github.com/tf2pickup-org/tf2pickup/issues/1061)) ([7e966ad](https://github.com/tf2pickup-org/tf2pickup/commit/7e966ad8c43fcb047b8fd7fbe60de9e208fd7e2b))
* **configuration:** validate setting ranges in the model ([#1041](https://github.com/tf2pickup-org/tf2pickup/issues/1041)) ([277d07a](https://github.com/tf2pickup-org/tf2pickup/commit/277d07aae7454a54848be24ab199e1365d939e58))
* **docker:** mount umami-db volume at postgres 18+ data root ([#1044](https://github.com/tf2pickup-org/tf2pickup/issues/1044)) ([f6a055f](https://github.com/tf2pickup-org/tf2pickup/commit/f6a055f5f99d8289b23c5cfded6e5abfe7a4c5ff))
* **games:** align filter dropdown options with the label ([#1047](https://github.com/tf2pickup-org/tf2pickup/issues/1047)) ([5f3cbe2](https://github.com/tf2pickup-org/tf2pickup/commit/5f3cbe20f650a87a5bf38616f661ec1ef418aa34))
* **games:** bring a game page up to date when its socket (re)connects ([#1055](https://github.com/tf2pickup-org/tf2pickup/issues/1055)) ([7c98d85](https://github.com/tf2pickup-org/tf2pickup/commit/7c98d8546951072eb03d33ac98e331b9d0a50160))
* **games:** game lifecycle owns activeGame occupancy ([#1042](https://github.com/tf2pickup-org/tf2pickup/issues/1042)) ([1f48c81](https://github.com/tf2pickup-org/tf2pickup/commit/1f48c81d19f4f5d2a3a88f48977466313bea557d))
* **games:** give sync-detected offline players the normal rejoin window ([#1054](https://github.com/tf2pickup-org/tf2pickup/issues/1054)) ([29dc7a7](https://github.com/tf2pickup-org/tf2pickup/commit/29dc7a72e40513ee3540ac320618389ff43d71cd))
* **games:** ignore game log lines with a malformed steam id ([#1063](https://github.com/tf2pickup-org/tf2pickup/issues/1063)) ([81cc162](https://github.com/tf2pickup-org/tf2pickup/commit/81cc16286ad173b2becf3128aa71daa7c6dbff8a))
* **games:** log the game-winning round before the game ends ([#1053](https://github.com/tf2pickup-org/tf2pickup/issues/1053)) ([10f37f6](https://github.com/tf2pickup-org/tf2pickup/commit/10f37f654fb6aeae68c10387ab40b124b232cb32))
* **games:** one launch token so a replayed auto launch reuses its game ([#1043](https://github.com/tf2pickup-org/tf2pickup/issues/1043)) ([5da6e35](https://github.com/tf2pickup-org/tf2pickup/commit/5da6e35fc5bccd2df467cebb13de982ddb8040e8))
* **html:** animate the profile menu with CSS and drop motion ([#1067](https://github.com/tf2pickup-org/tf2pickup/issues/1067)) ([96f24be](https://github.com/tf2pickup-org/tf2pickup/commit/96f24be74249b7e2c27aa2792c16af1a89ebf66b))
* **mumble:** support Mumble server v1.6.1001 ([#1056](https://github.com/tf2pickup-org/tf2pickup/issues/1056)) ([bb62af1](https://github.com/tf2pickup-org/tf2pickup/commit/bb62af1d9036acea5b284e272dc7063efc033d69))
* **otel:** load the package version synchronously so MongoDB gets instrumented ([#1049](https://github.com/tf2pickup-org/tf2pickup/issues/1049)) ([c4c304c](https://github.com/tf2pickup-org/tf2pickup/commit/c4c304c75b1935bf045c257e09e70d799e21268f))
* **queues:** drop the captain queue "missing: …" line ([#1038](https://github.com/tf2pickup-org/tf2pickup/issues/1038)) ([992f6c9](https://github.com/tf2pickup-org/tf2pickup/commit/992f6c9f2b65ebc2e02b1b947a4db12fa3ef6817))

### Features

* **admin:** pick queues from preset tiles on the admin queues page ([#1069](https://github.com/tf2pickup-org/tf2pickup/issues/1069)) ([a5fcdff](https://github.com/tf2pickup-org/tf2pickup/commit/a5fcdffbfa82f16fccc435798be99fb585d3f7ad))
* **players:** add Stats tab to player profile ([#1048](https://github.com/tf2pickup-org/tf2pickup/issues/1048)) ([2be9774](https://github.com/tf2pickup-org/tf2pickup/commit/2be97744c2531b127b83f52a1f6ccbb0b33e5049))
* **queues:** add mobile chat and online player sheet to the queue page ([#1060](https://github.com/tf2pickup-org/tf2pickup/issues/1060)) ([1309153](https://github.com/tf2pickup-org/tf2pickup/commit/130915306ab028eac03857579f646d4e2b267d56))

### Performance Improvements

* **chat:** store the author on the chat message ([#1050](https://github.com/tf2pickup-org/tf2pickup/issues/1050)) ([0517792](https://github.com/tf2pickup-org/tf2pickup/commit/0517792bb7ee7ecea20c2992736a89f0bcc39443))
* **games:** stop returning the game log on every line and prefilter match regexes ([#1058](https://github.com/tf2pickup-org/tf2pickup/issues/1058)) ([b37513a](https://github.com/tf2pickup-org/tf2pickup/commit/b37513a8c47eaae81bde12972c83d7896eb111b6))
* register only the used chart.js components instead of chart.js/auto ([#1066](https://github.com/tf2pickup-org/tf2pickup/issues/1066)) ([97ca303](https://github.com/tf2pickup-org/tf2pickup/commit/97ca3033799cd7bec3ee7e3ca6fcc77821242233))

### Dependencies

* @fastify/otel to v1.0.2 ([1eba15c](https://github.com/tf2pickup-org/tf2pickup/commit/1eba15cd1a5f7e6b20e177af02ec02170d38df2a))
* @fastify/static to v11 ([#1059](https://github.com/tf2pickup-org/tf2pickup/issues/1059)) ([41037b3](https://github.com/tf2pickup-org/tf2pickup/commit/41037b35abfea208039f73e39621e24435608dfc))
* @napi-rs/canvas to v1.2.0 ([8744d07](https://github.com/tf2pickup-org/tf2pickup/commit/8744d070f245b7013f1c4f1576057704dd37a528))
* @napi-rs/canvas to v1.2.1 ([252d275](https://github.com/tf2pickup-org/tf2pickup/commit/252d275492bf861ad42e8bc1a0eb33e03f5e0c61))
* chart.js to v4.6.2 ([7513fb0](https://github.com/tf2pickup-org/tf2pickup/commit/7513fb05b734f148fdbef130b6124358fbc3c984))
* marked to v18.3.0 ([b496318](https://github.com/tf2pickup-org/tf2pickup/commit/b49631860ba94d28d5f123ec76ea74fb84c896c2))
* opentelemetry-js-contrib monorepo ([1788887](https://github.com/tf2pickup-org/tf2pickup/commit/1788887384c7b1348e1eddee16eb7786c607ba3a))
* postcss to v8.5.34 ([c83da72](https://github.com/tf2pickup-org/tf2pickup/commit/c83da7238fb4a829d74a52b7147734556f5c356e))
* type-fest to v6 ([#1018](https://github.com/tf2pickup-org/tf2pickup/issues/1018)) ([416fddb](https://github.com/tf2pickup-org/tf2pickup/commit/416fddb78bce8ce98405f3d6ea9744e33ad5617a))
* ws to v8.23.1 ([bf95750](https://github.com/tf2pickup-org/tf2pickup/commit/bf95750d706767ff24ff783a10d5b2b442bbc98b))

# [5.0.0-alpha.5](https://github.com/tf2pickup-org/tf2pickup/compare/5.0.0-alpha.4...5.0.0-alpha.5) (2026-11-24)

### Bug Fixes

* **games:** explain why a substitute slot cannot be joined ([#1013](https://github.com/tf2pickup-org/tf2pickup/issues/1013)) ([c82d7f3](https://github.com/tf2pickup-org/tf2pickup/commit/c82d7f30c260d8611547b4c598f1c03ebd037606))
* **games:** hide the show skills toggle when no slot has a skill ([#1036](https://github.com/tf2pickup-org/tf2pickup/issues/1036)) ([1c872e0](https://github.com/tf2pickup-org/tf2pickup/commit/1c872e0ef458739927704412caf0768931a11475))
* **games:** show BLU score first in game list items ([#1034](https://github.com/tf2pickup-org/tf2pickup/issues/1034)) ([01b7a79](https://github.com/tf2pickup-org/tf2pickup/commit/01b7a7958a59082dd2499d79844e2053e163f619))
* **merge-instances:** compare migration names in the version check ([#1029](https://github.com/tf2pickup-org/tf2pickup/issues/1029)) ([948358b](https://github.com/tf2pickup-org/tf2pickup/commit/948358baef48d42aa86851178696e6e4d7b5355a)), closes [#1025](https://github.com/tf2pickup-org/tf2pickup/issues/1025)
* **queue:** keep mobile chat and online tabs visible ([#1011](https://github.com/tf2pickup-org/tf2pickup/issues/1011)) ([07aa445](https://github.com/tf2pickup-org/tf2pickup/commit/07aa4459fac83904e1fbdd66a3dc679cda7ad808))
* **queues:** explain how to re-enable blocked browser notifications ([#1037](https://github.com/tf2pickup-org/tf2pickup/issues/1037)) ([4961c35](https://github.com/tf2pickup-org/tf2pickup/commit/4961c35aef3d45ff3940f3e8b7844351074e1588))
* **queues:** keep the ban banner's relative time up to date ([#1033](https://github.com/tf2pickup-org/tf2pickup/issues/1033)) ([4a6f881](https://github.com/tf2pickup-org/tf2pickup/commit/4a6f8814a85bda0845db3ac21e77bc2cdf8cf2d0))
* **queues:** send captain draft updates as one frame ([#1017](https://github.com/tf2pickup-org/tf2pickup/issues/1017)) ([644e289](https://github.com/tf2pickup-org/tf2pickup/commit/644e289549b4d8e6ddac5ba4f2c8ee9b23d625e1))
* **queue:** stack the substitute banner so the class name stays visible ([#1012](https://github.com/tf2pickup-org/tf2pickup/issues/1012)) ([9c41df1](https://github.com/tf2pickup-org/tf2pickup/commit/9c41df199d089a63ac01a8cd42710fa823b3ed8d))
* **queues:** tell unpicked captain-draft players they weren't picked ([#1035](https://github.com/tf2pickup-org/tf2pickup/issues/1035)) ([85f4aab](https://github.com/tf2pickup-org/tf2pickup/commit/85f4aabcfa10133f07d4a92c67a4658abafdaa34))
* **queues:** wrap the queue switcher when it doesn't fit ([#1032](https://github.com/tf2pickup-org/tf2pickup/issues/1032)) ([fc5377f](https://github.com/tf2pickup-org/tf2pickup/commit/fc5377f153fed47f4d9d32ca81bd407e0bdec265))

### Features

* **admin:** group the admin sidebar by area ([#1022](https://github.com/tf2pickup-org/tf2pickup/issues/1022)) ([65b4657](https://github.com/tf2pickup-org/tf2pickup/commit/65b46575eb8a3be555615d47aebacec01e109381)), closes [#1021](https://github.com/tf2pickup-org/tf2pickup/issues/1021)
* **admin:** queue page with General, Maps and Timers tabs ([#1023](https://github.com/tf2pickup-org/tf2pickup/issues/1023)) ([0b932cf](https://github.com/tf2pickup-org/tf2pickup/commit/0b932cf89be6087eabc671826e10fc3d95a789f3)), closes [#1022](https://github.com/tf2pickup-org/tf2pickup/issues/1022) [#1021](https://github.com/tf2pickup-org/tf2pickup/issues/1021) [#1021](https://github.com/tf2pickup-org/tf2pickup/issues/1021)
* **admin:** redesign the queues list ([#1031](https://github.com/tf2pickup-org/tf2pickup/issues/1031)) ([f9b8810](https://github.com/tf2pickup-org/tf2pickup/commit/f9b88100db49f517774b2026f283660fdbe30d4d)), closes [#1021](https://github.com/tf2pickup-org/tf2pickup/issues/1021) [#1028](https://github.com/tf2pickup-org/tf2pickup/issues/1028) [#1028](https://github.com/tf2pickup-org/tf2pickup/issues/1028)
* **admin:** reorganize the Community section, link nerd settings to their pages ([#1028](https://github.com/tf2pickup-org/tf2pickup/issues/1028)) ([8b24074](https://github.com/tf2pickup-org/tf2pickup/commit/8b24074d0a5bf78df1e33cb6e0db452669e83445)), closes [#1027](https://github.com/tf2pickup-org/tf2pickup/issues/1027)
* **admin:** reorganize the Games section ([#1027](https://github.com/tf2pickup-org/tf2pickup/issues/1027)) ([4df9ef4](https://github.com/tf2pickup-org/tf2pickup/commit/4df9ef47760ef338bcad03894f5174e9360ab43d)), closes [#1026](https://github.com/tf2pickup-org/tf2pickup/issues/1026)
* **admin:** shared settings components, adopted on the games page ([#1021](https://github.com/tf2pickup-org/tf2pickup/issues/1021)) ([47e2a23](https://github.com/tf2pickup-org/tf2pickup/commit/47e2a2377f4cf001380657f85eed9c40473ddecc))
* **admin:** split player settings into Registration, Skill and Penalties ([#1026](https://github.com/tf2pickup-org/tf2pickup/issues/1026)) ([fda3dc7](https://github.com/tf2pickup-org/tf2pickup/commit/fda3dc72acb28065f6052e428ebfd23cc35745c0)), closes [#1025](https://github.com/tf2pickup-org/tf2pickup/issues/1025) [#1021](https://github.com/tf2pickup-org/tf2pickup/issues/1021)

### Dependencies

* @fastify/autoload to v6.6.0 ([ad24c06](https://github.com/tf2pickup-org/tf2pickup/commit/ad24c064d95a861678f6287c237b788f90cc6234))
* @fastify/multipart to v10.1.9 ([ba14038](https://github.com/tf2pickup-org/tf2pickup/commit/ba14038fb035ffbb737265349a29c176ce97ba72))
* @fastify/rate-limit to v11.3.0 ([32089ca](https://github.com/tf2pickup-org/tf2pickup/commit/32089ca57b8deaa50e9198226cfc76a097a6bc81))
* @fastify/static to v10.1.12 ([#1020](https://github.com/tf2pickup-org/tf2pickup/issues/1020)) ([2b6a0d0](https://github.com/tf2pickup-org/tf2pickup/commit/2b6a0d0b8a23caf76cd0327a691ed1b563bae850)), closes [#8203](https://github.com/tf2pickup-org/tf2pickup/issues/8203)
* marked to v18.2.1 ([280d7dd](https://github.com/tf2pickup-org/tf2pickup/commit/280d7dd68bb77a11348df7ff1396943e25b2b71e))
* mongodb to v7.9.1 ([fa6c19c](https://github.com/tf2pickup-org/tf2pickup/commit/fa6c19c6be131657653f5e175bd6ec29632efcce))
* motion to v14.14.0 ([08b9da4](https://github.com/tf2pickup-org/tf2pickup/commit/08b9da49993730b7b49c96a4270c2a62313c3f62))
* opentelemetry-js monorepo ([f298873](https://github.com/tf2pickup-org/tf2pickup/commit/f29887372346dfbe6623931389a082ebffab7d26))
* rcon-client to v5 ([#1016](https://github.com/tf2pickup-org/tf2pickup/issues/1016)) ([0faceee](https://github.com/tf2pickup-org/tf2pickup/commit/0faceeead10c74ea45196d95824a93bbc806dd97))
* ws to v8.23.0 ([5a59fd5](https://github.com/tf2pickup-org/tf2pickup/commit/5a59fd5851e684304a9e184163ad6dd4f36f7103))

# [5.0.0-alpha.4](https://github.com/tf2pickup-org/tf2pickup/compare/5.0.0-alpha.3...5.0.0-alpha.4) (2026-11-20)

### Bug Fixes

* **games:** prevent countdown seconds from rolling over to 60 ([#1009](https://github.com/tf2pickup-org/tf2pickup/issues/1009)) ([d47ee1b](https://github.com/tf2pickup-org/tf2pickup/commit/d47ee1b37479a59d77a5e6329f4b701f20a169bb))
* **games:** say "rejoined" when a player takes back their own slot ([#1008](https://github.com/tf2pickup-org/tf2pickup/issues/1008)) ([584ee48](https://github.com/tf2pickup-org/tf2pickup/commit/584ee482b2581993220f4f8ac44dd3b44252893a)), closes [#24](https://github.com/tf2pickup-org/tf2pickup/issues/24)
* **queue:** open the rules dialog at the first rule ([#1010](https://github.com/tf2pickup-org/tf2pickup/issues/1010)) ([8908c1c](https://github.com/tf2pickup-org/tf2pickup/commit/8908c1c867ac446f0d9894254392bc46b5e636f7))
* **queue:** preserve page state when accepting rules ([#1006](https://github.com/tf2pickup-org/tf2pickup/issues/1006)) ([5869615](https://github.com/tf2pickup-org/tf2pickup/commit/5869615b8882204a774e7abd85507a735f0c6627))

### Features

* bring back the map background ([#979](https://github.com/tf2pickup-org/tf2pickup/issues/979)) ([d529bc1](https://github.com/tf2pickup-org/tf2pickup/commit/d529bc1de3bbab2d0ec98c3f7ff44c34cceb8e9e))
* **gamemodes:** add 4v4 and ultitrio ([#991](https://github.com/tf2pickup-org/tf2pickup/issues/991)) ([7680343](https://github.com/tf2pickup-org/tf2pickup/commit/768034361ca185557d1cc40af7cff32ad325d609))
* **games:** cooldown levels decay while a player stays clean ([#1007](https://github.com/tf2pickup-org/tf2pickup/issues/1007)) ([fda8bfb](https://github.com/tf2pickup-org/tf2pickup/commit/fda8bfb13dc7c085c34c6528d3dc33fb8750497d))

### Dependencies

* postcss to v8.5.33 ([42b2920](https://github.com/tf2pickup-org/tf2pickup/commit/42b29209f1195392098f3b7a9a1df523ff77c9e9))

# [5.0.0-alpha.3](https://github.com/tf2pickup-org/tf2pickup/compare/5.0.0-alpha.2...5.0.0-alpha.3) (2026-11-19)

### Bug Fixes

* **a11y:** mark the profile avatar as decorative ([#1004](https://github.com/tf2pickup-org/tf2pickup/issues/1004)) ([018e090](https://github.com/tf2pickup-org/tf2pickup/commit/018e090069030996025a8aaad00524e459c98a28))
* **games:** drop substitutes from captain pools ([#999](https://github.com/tf2pickup-org/tf2pickup/issues/999)) ([78979c5](https://github.com/tf2pickup-org/tf2pickup/commit/78979c5695e108c9f40e49e06ea0b698ac3845ed))
* **mumble:** give substitutes their voice server link ([#998](https://github.com/tf2pickup-org/tf2pickup/issues/998)) ([a02bdae](https://github.com/tf2pickup-org/tf2pickup/commit/a02bdae9a05d5779b06410a20f52d4875cd52508))
* **queues:** count captain queue players in the admin panel and atlas heartbeat ([#996](https://github.com/tf2pickup-org/tf2pickup/issues/996)) ([de83411](https://github.com/tf2pickup-org/tf2pickup/commit/de8341178f6f1804908b22ba14d50fe36e00ae4d))

### Features

* **queues:** captain mode ([#992](https://github.com/tf2pickup-org/tf2pickup/issues/992)) ([ec21c32](https://github.com/tf2pickup-org/tf2pickup/commit/ec21c32643b65a70d830f8f65e6ede38352f506d)), closes [#788](https://github.com/tf2pickup-org/tf2pickup/issues/788) [#991](https://github.com/tf2pickup-org/tf2pickup/issues/991) [#308](https://github.com/tf2pickup-org/tf2pickup/issues/308)
* **queues:** redesign the ready-up dialog to match v5 ([#997](https://github.com/tf2pickup-org/tf2pickup/issues/997)) ([5046df0](https://github.com/tf2pickup-org/tf2pickup/commit/5046df0ff0aeafecde6dfc82732ec9f1b4089cc5))

### Dependencies

* @fastify/formbody to v9.0.2 ([fed0705](https://github.com/tf2pickup-org/tf2pickup/commit/fed070531d5364fcd441e6a247d6d215a7a93b44))
* @fastify/proxy-addr to v5.1.3 ([c1ab500](https://github.com/tf2pickup-org/tf2pickup/commit/c1ab5009ca0dba2ebba9bc8e1428133814a48d1f))
* @fastify/sensible to v6.0.8 ([8ba33c5](https://github.com/tf2pickup-org/tf2pickup/commit/8ba33c53c71dd308e15eb5eca2b759278382797c))
* @fastify/static to v10.1.11 ([2aeaeae](https://github.com/tf2pickup-org/tf2pickup/commit/2aeaeae0d01e33b9c0e20acb51e44965df96df39))

# [5.0.0-alpha.2](https://github.com/tf2pickup-org/tf2pickup/compare/5.0.0-alpha.1...5.0.0-alpha.2) (2026-11-17)

### Bug Fixes

* **admin:** return reply from skill export route so it is sent once ([#975](https://github.com/tf2pickup-org/tf2pickup/issues/975)) ([9810409](https://github.com/tf2pickup-org/tf2pickup/commit/981040907e65755021b6d803393b74ac93ffb479))
* **chat:** stop logging oobErrorNoTarget when a new chat day starts ([#980](https://github.com/tf2pickup-org/tf2pickup/issues/980)) ([800c77d](https://github.com/tf2pickup-org/tf2pickup/commit/800c77d91431101089c17a214ab31ab0c2e1acfb)), closes [#968](https://github.com/tf2pickup-org/tf2pickup/issues/968)
* **games:** explain cooldown bans in plain language ([#982](https://github.com/tf2pickup-org/tf2pickup/issues/982)) ([b370cc6](https://github.com/tf2pickup-org/tf2pickup/commit/b370cc62e53166dd237bb011318c41e9780bdfc1)), closes [#18](https://github.com/tf2pickup-org/tf2pickup/issues/18)
* **games:** keep the connect info hidden once a game ends ([#984](https://github.com/tf2pickup-org/tf2pickup/issues/984)) ([001c88c](https://github.com/tf2pickup-org/tf2pickup/commit/001c88c987dbdccedaa9643020ea85831ea3108f))
* **games:** let the event list grow to fit its events on mobile ([#974](https://github.com/tf2pickup-org/tf2pickup/issues/974)) ([094f8a8](https://github.com/tf2pickup-org/tf2pickup/commit/094f8a893487b91d451aa48f5c2b79a9bf0abb21))
* **games:** only push connection status for slots that render it ([#983](https://github.com/tf2pickup-org/tf2pickup/issues/983)) ([788d6b6](https://github.com/tf2pickup-org/tf2pickup/commit/788d6b620aeb5abc7a2624630390feb081a7c6d4))
* **queue:** add a skip link past the chat and online player list ([#973](https://github.com/tf2pickup-org/tf2pickup/issues/973)) ([02585e1](https://github.com/tf2pickup-org/tf2pickup/commit/02585e14dd928d70342b60a2f7226725efd8355e))
* **queue:** don't apply a stale queue title after leaving the queue page ([#985](https://github.com/tf2pickup-org/tf2pickup/issues/985)) ([7cdc75c](https://github.com/tf2pickup-org/tf2pickup/commit/7cdc75c15d6bab5e7c4b62b3954070d00dc7650b))
* **queue:** make the queue engine the sole writer of queue collections ([#989](https://github.com/tf2pickup-org/tf2pickup/issues/989)) ([9b17f93](https://github.com/tf2pickup-org/tf2pickup/commit/9b17f934a1f63234a254d3251dd972fad828143f))
* **queue:** skip the queue switcher count update when there is no switcher ([#972](https://github.com/tf2pickup-org/tf2pickup/issues/972)) ([f88c6b1](https://github.com/tf2pickup-org/tf2pickup/commit/f88c6b168f8c48545c06edb0eca7eb02e22db0fa))
* **websocket:** drop page-scoped swaps that race a navigation ([#986](https://github.com/tf2pickup-org/tf2pickup/issues/986)) ([3eb0a83](https://github.com/tf2pickup-org/tf2pickup/commit/3eb0a83e3e700fe3721a24acef343f7e14238048))

### Features

* **auth:** let test auth reset a player's rules acceptance ([#981](https://github.com/tf2pickup-org/tf2pickup/issues/981)) ([b04b629](https://github.com/tf2pickup-org/tf2pickup/commit/b04b629b0914477aa02e587e07fc30a988c537b8))
* **etf2l:** sync ETF2L.org bans ([#988](https://github.com/tf2pickup-org/tf2pickup/issues/988)) ([64a0d68](https://github.com/tf2pickup-org/tf2pickup/commit/64a0d68d6da63f724e20eb09dc5846a6110475a0))

### Dependencies

* @napi-rs/canvas to v1.1.1 ([1505d6c](https://github.com/tf2pickup-org/tf2pickup/commit/1505d6cc18e0858ce7f7e1f394535511460758a3))
* discord.js to v14.28.1 ([95fde60](https://github.com/tf2pickup-org/tf2pickup/commit/95fde603d23d13adebdc72ae7f0afb634bedc656))
* marked to v18.2.0 ([e2be9e9](https://github.com/tf2pickup-org/tf2pickup/commit/e2be9e97e9f3f9b1e8f7e589ebe3f37665b55bb0))
* mongodb to v7.9.0 ([7fbfdd7](https://github.com/tf2pickup-org/tf2pickup/commit/7fbfdd7751c987d5e1b46a90ed5b27e01b3d9f16))
* openid to v2.0.19 ([a1b4cc0](https://github.com/tf2pickup-org/tf2pickup/commit/a1b4cc0367dd06e72cb318105bbacaac50c0aa9a))
* sanitize-html to v2.18.2 ([fea8bd4](https://github.com/tf2pickup-org/tf2pickup/commit/fea8bd4dedc30472c6429527892f54550bf24a92))
* tailwindcss monorepo to v4.3.5 ([b28589b](https://github.com/tf2pickup-org/tf2pickup/commit/b28589bd772e932760ee8630da3ec996f231a285))
* ws to v8.22.2 ([a2f93c1](https://github.com/tf2pickup-org/tf2pickup/commit/a2f93c1a0f86e358fa780048d53c58eb78ef6da3))

# [5.0.0-alpha.1](https://github.com/tf2pickup-org/tf2pickup/compare/5.0.0-alpha.0...5.0.0-alpha.1) (2026-11-13)

### Bug Fixes

* **chat:** group messages by day with sticky date separators ([#968](https://github.com/tf2pickup-org/tf2pickup/issues/968)) ([4644d34](https://github.com/tf2pickup-org/tf2pickup/commit/4644d3409eacc527ba034fde00d4a6a7338dcba7))
* **games:** confirm copying the connect string ([#970](https://github.com/tf2pickup-org/tf2pickup/issues/970)) ([1ed3bf5](https://github.com/tf2pickup-org/tf2pickup/commit/1ed3bf5589302118460dcf28416df509a90f6649))
* **games:** keep syncing later slots after a replaced player ([#971](https://github.com/tf2pickup-org/tf2pickup/issues/971)) ([b9aa77a](https://github.com/tf2pickup-org/tf2pickup/commit/b9aa77a5f280095759179f6236a74564cbcd8c99))
* only send out-of-band swaps that have a target on the page ([#969](https://github.com/tf2pickup-org/tf2pickup/issues/969)) ([1248552](https://github.com/tf2pickup-org/tf2pickup/commit/1248552c2324e9ed12486363185bf0d4d87eaeb4))
* **queue:** hide skill tooltip for gamemodes that aren't auto-balanced ([#967](https://github.com/tf2pickup-org/tf2pickup/issues/967)) ([916baa5](https://github.com/tf2pickup-org/tf2pickup/commit/916baa5999b4135e4798ff794c25f20b0871aea9))
* **queue:** keep team player counters in sync in compact queues ([#966](https://github.com/tf2pickup-org/tf2pickup/issues/966)) ([6967a34](https://github.com/tf2pickup-org/tf2pickup/commit/6967a3438d64d0f30b4af7d475cd6720244073bb))
* **sounds:** de-duplicate notification sounds across browser tabs ([#831](https://github.com/tf2pickup-org/tf2pickup/issues/831)) ([983d859](https://github.com/tf2pickup-org/tf2pickup/commit/983d859f27e8387ff43b29a32a4628db048973da))

### Dependencies

* dotenv to v18.0.10 ([e40c0c5](https://github.com/tf2pickup-org/tf2pickup/commit/e40c0c5a0e4811f7f2780a10bcdab35b0e07c272))

# [5.0.0-alpha.0](https://github.com/tf2pickup-org/tf2pickup/compare/4.25.6...5.0.0-alpha.0) (2026-11-12)

### Bug Fixes

* **players:** resolve a missing skill the same way everywhere ([#885](https://github.com/tf2pickup-org/tf2pickup/issues/885)) ([c5db356](https://github.com/tf2pickup-org/tf2pickup/commit/c5db3561f195af8f38a16b4f1eca469d7997f1e0)), closes [#884](https://github.com/tf2pickup-org/tf2pickup/issues/884)
* **queues:** stop banned players from joining over the websocket ([#886](https://github.com/tf2pickup-org/tf2pickup/issues/886)) ([8f8c388](https://github.com/tf2pickup-org/tf2pickup/commit/8f8c388785a46b1c0f32d16e71c93a8fd21f9adb)), closes [#885](https://github.com/tf2pickup-org/tf2pickup/issues/885)

### Features

* **admin:** manage queues from the admin panel ([#862](https://github.com/tf2pickup-org/tf2pickup/issues/862)) ([ba08b99](https://github.com/tf2pickup-org/tf2pickup/commit/ba08b9928125ba6ddf1f0b88ae0df2fde09b8542)), closes [#861](https://github.com/tf2pickup-org/tf2pickup/issues/861)
* **admin:** move the admin panel and edit player shell to 5.0 ([#903](https://github.com/tf2pickup-org/tf2pickup/issues/903)) ([6444cf5](https://github.com/tf2pickup-org/tf2pickup/commit/6444cf5768b32b845b19264d6ec4b97b07a2888d)), closes [#902](https://github.com/tf2pickup-org/tf2pickup/issues/902)
* **gamemode:** partition games and player data by gamemode ([#860](https://github.com/tf2pickup-org/tf2pickup/issues/860)), closes [#859](https://github.com/tf2pickup-org/tf2pickup/issues/859) [#816](https://github.com/tf2pickup-org/tf2pickup/issues/816) [#819](https://github.com/tf2pickup-org/tf2pickup/issues/819)
* **gamemodes:** keep skill to the auto-balanced gamemodes ([#881](https://github.com/tf2pickup-org/tf2pickup/issues/881)) ([b927280](https://github.com/tf2pickup-org/tf2pickup/commit/b927280d8b2116841104ab4cdd81201f80949137)), closes [#868](https://github.com/tf2pickup-org/tf2pickup/issues/868)
* **games:** redesign the game page ([#897](https://github.com/tf2pickup-org/tf2pickup/issues/897)) ([f411a1f](https://github.com/tf2pickup-org/tf2pickup/commit/f411a1fa8e298f41537d7f1e81997541e1b99283)), closes [#889](https://github.com/tf2pickup-org/tf2pickup/issues/889)
* **games:** redesign the games page and filter it by gamemode ([#888](https://github.com/tf2pickup-org/tf2pickup/issues/888)) ([6ad9758](https://github.com/tf2pickup-org/tf2pickup/commit/6ad97588f490464f90b726e07e7eafcdcf99dff9))
* **players:** redesign the player profile game history ([#889](https://github.com/tf2pickup-org/tf2pickup/issues/889)) ([1b8dc3e](https://github.com/tf2pickup-org/tf2pickup/commit/1b8dc3ec9220fe46736ee28e2fddd967958486d7))
* **players:** show and edit player data per gamemode ([#863](https://github.com/tf2pickup-org/tf2pickup/issues/863)), closes [#862](https://github.com/tf2pickup-org/tf2pickup/issues/862) [#860](https://github.com/tf2pickup-org/tf2pickup/issues/860) [#860](https://github.com/tf2pickup-org/tf2pickup/issues/860)
* **queues:** animate switching between queues ([#900](https://github.com/tf2pickup-org/tf2pickup/issues/900)) ([f134732](https://github.com/tf2pickup-org/tf2pickup/commit/f134732d174757cb7f7bc5145202673f5fa5f5c0)), closes [#898](https://github.com/tf2pickup-org/tf2pickup/issues/898)
* **queues:** merge another instance into this one ([#867](https://github.com/tf2pickup-org/tf2pickup/issues/867)) ([d94bcde](https://github.com/tf2pickup-org/tf2pickup/commit/d94bcde01e6082639eadde953bcf7d9e1a70fff1)), closes [#866](https://github.com/tf2pickup-org/tf2pickup/issues/866) [#826](https://github.com/tf2pickup-org/tf2pickup/issues/826)
* **queues:** queues API, per-queue telemetry, metrics and Discord prompts ([#866](https://github.com/tf2pickup-org/tf2pickup/issues/866)) ([93dbfcd](https://github.com/tf2pickup-org/tf2pickup/commit/93dbfcd848e29bd320a6271209a193eadc85ea1b)), closes [#865](https://github.com/tf2pickup-org/tf2pickup/issues/865)
* **queues:** serve each queue at /q/<slug> and switch queues in place ([#865](https://github.com/tf2pickup-org/tf2pickup/issues/865)) ([0b72525](https://github.com/tf2pickup-org/tf2pickup/commit/0b72525db85cf089b26923f60792e8d4a538701f)), closes [#863](https://github.com/tf2pickup-org/tf2pickup/issues/863)
* **queues:** store queues in the database and key the queue engine by queue ([#861](https://github.com/tf2pickup-org/tf2pickup/issues/861)), closes [#860](https://github.com/tf2pickup-org/tf2pickup/issues/860) [#820](https://github.com/tf2pickup-org/tf2pickup/issues/820)
* redesign the hall of fame, document and player list pages ([#898](https://github.com/tf2pickup-org/tf2pickup/issues/898)) ([dcd43d3](https://github.com/tf2pickup-org/tf2pickup/commit/dcd43d3d257b727e5dcd9e4c144f9a42f3848370)), closes [#897](https://github.com/tf2pickup-org/tf2pickup/issues/897)
* redesign the stats, settings and staff pages ([#902](https://github.com/tf2pickup-org/tf2pickup/issues/902)) ([9a16da7](https://github.com/tf2pickup-org/tf2pickup/commit/9a16da7ed60636a0c7004ce69aa269e426f91b4d)), closes [#901](https://github.com/tf2pickup-org/tf2pickup/issues/901)

### Performance Improvements

* **queues:** load the default skill once per render, not per slot ([#887](https://github.com/tf2pickup-org/tf2pickup/issues/887)) ([4c2ad5f](https://github.com/tf2pickup-org/tf2pickup/commit/4c2ad5fb3b7588abaeb15bf4bb95a6ab119b6838)), closes [#886](https://github.com/tf2pickup-org/tf2pickup/issues/886)

### BREAKING CHANGES

* **players:** `QUEUE_CONFIG` is read only by the upgrade migrations.
  Changing it no longer changes the gamemode of a running instance; manage
  queues in the admin panel instead.
* **gamemode:** `stats.gamesByClass` in `/api/v1/players` is nested by
  gamemode (`{ "6v6": { "scout": 12 } }` instead of `{ "scout": 12 }`).

  ---------
* **queues:** the `queue.*` configuration keys are removed; queue
  settings and the map pool live on the queue itself. The upgrade
  migration moves them onto `auto-<QUEUE_CONFIG>`.

  ---------

## [4.25.7](https://github.com/tf2pickup-org/tf2pickup/compare/4.25.6...4.25.7) (2026-11-22)

### Dependencies

* rcon-client to v5 ([#1016](https://github.com/tf2pickup-org/tf2pickup/issues/1016)) ([17889cd](https://github.com/tf2pickup-org/tf2pickup/commit/17889cd51155294c2ba2f5645e4d1c7be1683f1e))

## [4.25.6](https://github.com/tf2pickup-org/tf2pickup/compare/4.25.5...4.25.6) (2026-11-12)

### Dependencies

* @fastify/proxy-addr to v5.1.2 ([5325140](https://github.com/tf2pickup-org/tf2pickup/commit/53251400d5f5e8458bce769a36190a2e71ebe9a8))
* address open dependabot alerts ([#962](https://github.com/tf2pickup-org/tf2pickup/issues/962)) ([ed2463f](https://github.com/tf2pickup-org/tf2pickup/commit/ed2463ff757b09e0ae4cd0c5c99ad8b7bcea503b)), closes [#961](https://github.com/tf2pickup-org/tf2pickup/issues/961)

## [4.25.5](https://github.com/tf2pickup-org/tf2pickup/compare/4.25.4...4.25.5) (2026-11-11)

### Bug Fixes

* **queue:** restore map vote thumbnail gradient ([#960](https://github.com/tf2pickup-org/tf2pickup/issues/960)) ([7c1cfad](https://github.com/tf2pickup-org/tf2pickup/commit/7c1cfadbf12f75d013db44cee9e261d144e6e2cf)), closes [#956](https://github.com/tf2pickup-org/tf2pickup/issues/956)

### Dependencies

* @fastify/otel to v1 ([#957](https://github.com/tf2pickup-org/tf2pickup/issues/957)) ([f82e9fd](https://github.com/tf2pickup-org/tf2pickup/commit/f82e9fd30fc30425514704e688769aa386a3ce04)), closes [#8203](https://github.com/tf2pickup-org/tf2pickup/issues/8203)

## [4.25.4](https://github.com/tf2pickup-org/tf2pickup/compare/4.25.3...4.25.4) (2026-11-11)

### Bug Fixes

* **etf2l:** migrate to api.etf2l.org ahead of api-v2 sunset ([#951](https://github.com/tf2pickup-org/tf2pickup/issues/951)) ([30a2939](https://github.com/tf2pickup-org/tf2pickup/commit/30a2939b4ed8ce68a62616d905abf03180b81897))
* key rate limiter and client IPs on trusted req.ip ([#955](https://github.com/tf2pickup-org/tf2pickup/issues/955)) ([28a090e](https://github.com/tf2pickup-org/tf2pickup/commit/28a090eef3329cbf2eddbda2d3ad4eeb00d25d4a))
* **queue:** keep map vote border below tooltips ([#956](https://github.com/tf2pickup-org/tf2pickup/issues/956)) ([e76848c](https://github.com/tf2pickup-org/tf2pickup/commit/e76848cadfa72552f6a9d5bae0feb9f1dce4c3bf))

### Dependencies

* es-toolkit to v1.53.2 ([c538ca2](https://github.com/tf2pickup-org/tf2pickup/commit/c538ca2d1a49ca37ad54f6185479fc29f4b6bede))
* mongodb to v7.8.0 ([#938](https://github.com/tf2pickup-org/tf2pickup/issues/938)) ([076c24c](https://github.com/tf2pickup-org/tf2pickup/commit/076c24cb27a76da8d6dd89653c38ff2d0690031a))

## [4.25.3](https://github.com/tf2pickup-org/tf2pickup/compare/4.25.2...4.25.3) (2026-11-10)

### Bug Fixes

* **a11y:** keep keyboard focus across websocket swaps ([#950](https://github.com/tf2pickup-org/tf2pickup/issues/950)) ([ff98aab](https://github.com/tf2pickup-org/tf2pickup/commit/ff98aab61b0b434d95d1f0b2ba90cd4f0e7e293e))

## [4.25.2](https://github.com/tf2pickup-org/tf2pickup/compare/4.25.1...4.25.2) (2026-11-10)

### Bug Fixes

* **games:** wait for the map config's whitelist download before setting ours ([#949](https://github.com/tf2pickup-org/tf2pickup/issues/949)) ([d19bce2](https://github.com/tf2pickup-org/tf2pickup/commit/d19bce2ed1d9d8f7e03aa7dcd5b2fe8775b866a5))
* **ui:** make the mobile nav menu background opaque ([#942](https://github.com/tf2pickup-org/tf2pickup/issues/942)) ([ba9b72e](https://github.com/tf2pickup-org/tf2pickup/commit/ba9b72e8552e5999a16255a24d3f5597b2173e08)), closes [#725](https://github.com/tf2pickup-org/tf2pickup/issues/725)

### Dependencies

* @fastify/etag to v6.2.2 ([#945](https://github.com/tf2pickup-org/tf2pickup/issues/945)) ([94eca7a](https://github.com/tf2pickup-org/tf2pickup/commit/94eca7ad132f6ce3ba2b957f446af334e4fe825d)), closes [#8203](https://github.com/tf2pickup-org/tf2pickup/issues/8203)
* @fastify/multipart to v10.1.8 ([#948](https://github.com/tf2pickup-org/tf2pickup/issues/948)) ([5c850e4](https://github.com/tf2pickup-org/tf2pickup/commit/5c850e46133f7a6d849af6edce82cb2bdb0e829a)), closes [#8203](https://github.com/tf2pickup-org/tf2pickup/issues/8203)

## [4.25.1](https://github.com/tf2pickup-org/tf2pickup/compare/4.25.0...4.25.1) (2026-11-08)

### Bug Fixes

* **pre-ready:** announce the pre-readied state ([#940](https://github.com/tf2pickup-org/tf2pickup/issues/940)) ([479f336](https://github.com/tf2pickup-org/tf2pickup/commit/479f3366a564dda283c063041646398cc2fb0015))
* **queue:** send queue slot updates only to the queue page ([#941](https://github.com/tf2pickup-org/tf2pickup/issues/941)) ([d0d73e2](https://github.com/tf2pickup-org/tf2pickup/commit/d0d73e2f4a956dd44649459b735de241407888c3))

### Dependencies

* @fastify/multipart to v10.1.7 ([18326a3](https://github.com/tf2pickup-org/tf2pickup/commit/18326a3eb852384b736af225532a4fbd7a223abd))
* @fastify/rate-limit to v11.2.2 ([451a281](https://github.com/tf2pickup-org/tf2pickup/commit/451a281bc07b7cd6c86a2d6782486a3426bd5a60))
* @fastify/secure-session to v8.4.2 ([78fe415](https://github.com/tf2pickup-org/tf2pickup/commit/78fe415b3b6c7eb2a387d1e89aa92d4d9df98faa))
* @fastify/static to v10.1.10 ([2f9dff4](https://github.com/tf2pickup-org/tf2pickup/commit/2f9dff4aabb3f1f346b2283dea968b4a4f18c30c))
* @fastify/websocket to v11.3.7 ([5e26287](https://github.com/tf2pickup-org/tf2pickup/commit/5e2628752db6aa57d1aaf265b2207f41201cc1b0))
* @napi-rs/canvas to v1.1.0 ([f6a9ee8](https://github.com/tf2pickup-org/tf2pickup/commit/f6a9ee8c0b7128955235ffe9e646509d877d5eef))
* fastify to v5.12.8 ([3f22810](https://github.com/tf2pickup-org/tf2pickup/commit/3f22810475085ee27e06f64a58481b15faa11de9))
* marked to v18.1.3 ([4de0c47](https://github.com/tf2pickup-org/tf2pickup/commit/4de0c47dc63004716f4fa595d56005d071c1b92f))
* motion to v14.9.0 ([fa86d05](https://github.com/tf2pickup-org/tf2pickup/commit/fa86d05b153f129295face5692b286fdddfc8b00))
* motion to v14.9.1 ([4a2ff1e](https://github.com/tf2pickup-org/tf2pickup/commit/4a2ff1e0eeeea9946d8d995e348a5855246deea4))
* tailwindcss monorepo to v4.3.4 ([285022a](https://github.com/tf2pickup-org/tf2pickup/commit/285022a07b56e254870361a3e8bb9f3d1d7117d7))

# [4.25.0](https://github.com/tf2pickup-org/tf2pickup/compare/4.24.1...4.25.0) (2026-11-04)

### Features

* **mumble:** hand over team channels on substitutions and open them at game end ([#932](https://github.com/tf2pickup-org/tf2pickup/issues/932)) ([26ca47a](https://github.com/tf2pickup-org/tf2pickup/commit/26ca47ae1d20d71bf60c6345a50d1543fa15d1b8))
* **mumble:** keep game channels to their players with ACLs ([#931](https://github.com/tf2pickup-org/tf2pickup/issues/931)) ([37b5908](https://github.com/tf2pickup-org/tf2pickup/commit/37b590869882057c4b91b821c064c2eec8373538)), closes [tf2pickup-org/docs.tf2pickup.org#188](https://github.com/tf2pickup-org/docs.tf2pickup.org/issues/188)
* **mumble:** let admins see and unlink a player's Mumble certificate ([#933](https://github.com/tf2pickup-org/tf2pickup/issues/933)) ([d381849](https://github.com/tf2pickup-org/tf2pickup/commit/d38184992164b478cff7815e09ee78cdc8c1e705))
* **mumble:** link players' Mumble certificates with a verification code ([#928](https://github.com/tf2pickup-org/tf2pickup/issues/928)) ([cbdcd50](https://github.com/tf2pickup-org/tf2pickup/commit/cbdcd50d36665bb73861d038b3cb82e7889cc75a))
* **mumble:** opt-in player verification switch and privilege checklist ([#927](https://github.com/tf2pickup-org/tf2pickup/issues/927)) ([87c14c1](https://github.com/tf2pickup-org/tf2pickup/commit/87c14c170ce20dba43f0fcd41e57f9886b78eeb7))
* **mumble:** verify players by matching their Mumble and game server IPs ([#930](https://github.com/tf2pickup-org/tf2pickup/issues/930)) ([f4a464e](https://github.com/tf2pickup-org/tf2pickup/commit/f4a464e8e894714ef10836ea01f1d6030eed8f8d)), closes [#3](https://github.com/tf2pickup-org/tf2pickup/issues/3)

### Dependencies

* @fastify/websocket to v11.3.6 ([d69f3cd](https://github.com/tf2pickup-org/tf2pickup/commit/d69f3cd26f748254f224414b321921b75a86a5ea))
* @tf2pickup-org/mumble-client to v0.15.2 ([cfe678b](https://github.com/tf2pickup-org/tf2pickup/commit/cfe678bff84179ec7154ee630e3ecf75a6764099))
* es-toolkit to v1.53.1 ([073954c](https://github.com/tf2pickup-org/tf2pickup/commit/073954c4d53e43c99eba01820e0970866e668eb7))
* ws to v8.22.1 ([11459af](https://github.com/tf2pickup-org/tf2pickup/commit/11459af514bc9c527a16164182600a3c371a8ddf))

## [4.24.1](https://github.com/tf2pickup-org/tf2pickup/compare/4.24.0...4.24.1) (2026-11-02)

### Dependencies

* @fastify/otel to v0.21.4 ([#919](https://github.com/tf2pickup-org/tf2pickup/issues/919)) ([87abb45](https://github.com/tf2pickup-org/tf2pickup/commit/87abb4544a0269179ee83432c603a12563589d53)), closes [#8203](https://github.com/tf2pickup-org/tf2pickup/issues/8203)
* @fastify/static to v10.1.8 ([4d51ba9](https://github.com/tf2pickup-org/tf2pickup/commit/4d51ba9bd25d868fca9d90e4917ab60063df6847))
* @tf2pickup-org/mumble-client to v0.14.0 ([0b74915](https://github.com/tf2pickup-org/tf2pickup/commit/0b749154d8f301db4aba26c38db21f61f127978d))
* @tf2pickup-org/mumble-client to v0.15.1 ([d1d0d6b](https://github.com/tf2pickup-org/tf2pickup/commit/d1d0d6bc059f0cdf99d0625ac3425615d73fa597))
* chart.js to v4.6.1 ([f08543e](https://github.com/tf2pickup-org/tf2pickup/commit/f08543ed0a01b78c4de301622c3efa0cf064dc4c))
* es-toolkit to v1.53.0 ([6616134](https://github.com/tf2pickup-org/tf2pickup/commit/6616134e5f67891d0def01e712caea97b5b81186))
* linkifyjs monorepo to v4.4.0 ([10f4a2b](https://github.com/tf2pickup-org/tf2pickup/commit/10f4a2bdcebdfb22047f4f6fd35723487da37933))
* marked to v18.1.2 ([ea7d846](https://github.com/tf2pickup-org/tf2pickup/commit/ea7d8469536bb2cc3fa7171ececb48ff5faf0284))
* mime to v4.1.2 ([5658950](https://github.com/tf2pickup-org/tf2pickup/commit/56589506894d6981b1f663ef65e24c41dd00401f))
* motion to v14 ([#895](https://github.com/tf2pickup-org/tf2pickup/issues/895)) ([19c0c79](https://github.com/tf2pickup-org/tf2pickup/commit/19c0c79fc2c32a39b0e7f77c596530d1481e7ff8))
* motion to v14.8.0 ([084045f](https://github.com/tf2pickup-org/tf2pickup/commit/084045f7060ada1441e1e019a6eb6765c1df0bd2))
* opentelemetry to v3 ([#923](https://github.com/tf2pickup-org/tf2pickup/issues/923)) ([122d821](https://github.com/tf2pickup-org/tf2pickup/commit/122d82127a422786c85050352076cbbab9a23d92)), closes [#913](https://github.com/tf2pickup-org/tf2pickup/issues/913) [#916](https://github.com/tf2pickup-org/tf2pickup/issues/916) [#917](https://github.com/tf2pickup-org/tf2pickup/issues/917) [#916](https://github.com/tf2pickup-org/tf2pickup/issues/916) [#917](https://github.com/tf2pickup-org/tf2pickup/issues/917)
* opentelemetry-js monorepo ([#916](https://github.com/tf2pickup-org/tf2pickup/issues/916)) ([c71c134](https://github.com/tf2pickup-org/tf2pickup/commit/c71c134b25a3284cf95dc4242b16e4dc7fcfbb1c)), closes [#8203](https://github.com/tf2pickup-org/tf2pickup/issues/8203)
* postcss to v8.5.32 ([1dffbf9](https://github.com/tf2pickup-org/tf2pickup/commit/1dffbf907fc7c12530092c43d3475f026f70696e))

# [4.24.0](https://github.com/tf2pickup-org/tf2pickup/compare/4.23.15...4.24.0) (2026-10-26)

### Features

* **games:** log force-ended games ([#914](https://github.com/tf2pickup-org/tf2pickup/issues/914)) ([ec4e6a3](https://github.com/tf2pickup-org/tf2pickup/commit/ec4e6a3e490e6666a6bdce3bfa5759a1e9526f59))

### Dependencies

* @fastify/accepts to v5.0.7 ([#905](https://github.com/tf2pickup-org/tf2pickup/issues/905)) ([c41b7a9](https://github.com/tf2pickup-org/tf2pickup/commit/c41b7a98bbdb631900d3d20f4fad842b7d473138)), closes [#8203](https://github.com/tf2pickup-org/tf2pickup/issues/8203)
* @fastify/autoload to v6.5.1 ([da5e4c3](https://github.com/tf2pickup-org/tf2pickup/commit/da5e4c3ee138e078361b13d0c5f9c9f897e740ec))
* @fastify/etag to v6.2.1 ([9457684](https://github.com/tf2pickup-org/tf2pickup/commit/945768439a3488a3149d3b2c19d57df261b62c55))
* @fastify/flash to v6.0.6 ([059321f](https://github.com/tf2pickup-org/tf2pickup/commit/059321f8c96a6c9a5d272f2d032c58ad2f38acce))
* @fastify/formbody to v9.0.1 ([d165563](https://github.com/tf2pickup-org/tf2pickup/commit/d165563d4d9b64d18aaa3275457db603b44e5f5b))
* @fastify/helmet to v13.1.2 ([5b58dec](https://github.com/tf2pickup-org/tf2pickup/commit/5b58dec463b8e43b5dee7b51985803855e3706bd))
* @fastify/helmet to v13.2.0 ([9578162](https://github.com/tf2pickup-org/tf2pickup/commit/9578162dc9eb27965330e667e7207ada63e38acd))
* @fastify/multipart to v10.1.3 ([3533eaa](https://github.com/tf2pickup-org/tf2pickup/commit/3533eaa6d6707e497b21b4b132833f292541f9d6))
* @fastify/multipart to v10.1.4 ([2c7a841](https://github.com/tf2pickup-org/tf2pickup/commit/2c7a84176b67c286cf1f548a5e50b478c7a04d95))
* @fastify/multipart to v10.1.6 ([be0a41e](https://github.com/tf2pickup-org/tf2pickup/commit/be0a41e5d0cdb6504540bbd95f3744625c279222))
* @fastify/otel to v0.21.2 ([46be797](https://github.com/tf2pickup-org/tf2pickup/commit/46be797ad9fd1d674090ebf18d96ad3e2be62761))
* @fastify/otel to v0.21.3 ([#912](https://github.com/tf2pickup-org/tf2pickup/issues/912)) ([d22e5b2](https://github.com/tf2pickup-org/tf2pickup/commit/d22e5b228a21d73658514e9454684c9d78b5848c)), closes [#8203](https://github.com/tf2pickup-org/tf2pickup/issues/8203)
* @fastify/rate-limit to v11.2.1 ([e4da300](https://github.com/tf2pickup-org/tf2pickup/commit/e4da3001a2ee7c641cf1eb7839158be241360121))
* @fastify/request-context to v7.0.2 ([0cd0f00](https://github.com/tf2pickup-org/tf2pickup/commit/0cd0f00a810a1412e3cc01a581ee4b3adbc46a22))
* @fastify/request-context to v7.0.5 ([5a842fe](https://github.com/tf2pickup-org/tf2pickup/commit/5a842fe54d1dfda7c8f8f43b6c49f9c91a1999cb))
* @fastify/secure-session to v8.4.1 ([43e4658](https://github.com/tf2pickup-org/tf2pickup/commit/43e4658edda715673de3a948200e18e9ef9b2c88))
* @fastify/sensible to v6.0.7 ([e39ed15](https://github.com/tf2pickup-org/tf2pickup/commit/e39ed1577cd87a24e3037eafd413a159628851b3))
* @fastify/static to v10.1.6 ([0be2d65](https://github.com/tf2pickup-org/tf2pickup/commit/0be2d657e1ab0673994884fd93ceabd6067f85a0))
* @fastify/static to v10.1.7 ([5db4c38](https://github.com/tf2pickup-org/tf2pickup/commit/5db4c38270f8e01e10262a9efc80c7106480c225))
* @fastify/websocket to v11.3.3 ([7e8087a](https://github.com/tf2pickup-org/tf2pickup/commit/7e8087a54e29d7f9385582cec1c89f90708e87b2))
* @fastify/websocket to v11.3.4 ([ab33a5a](https://github.com/tf2pickup-org/tf2pickup/commit/ab33a5a3417ac72b1fea29144091e2913347e0db))
* @napi-rs/canvas to v1.0.11 ([515c607](https://github.com/tf2pickup-org/tf2pickup/commit/515c6070125ad4a879f77b71a06942260f1a0c84))
* @napi-rs/canvas to v1.0.13 ([41fba0f](https://github.com/tf2pickup-org/tf2pickup/commit/41fba0fa6b2896f6ca866410dee2e2045b5ac765))
* @opentelemetry/auto-instrumentations-node to v0.81.1 ([aaa8d75](https://github.com/tf2pickup-org/tf2pickup/commit/aaa8d755edfc6159bbc62ab9cbcbb201c0ad9e75))
* @opentelemetry/auto-instrumentations-node to v0.81.2 ([c5c813d](https://github.com/tf2pickup-org/tf2pickup/commit/c5c813d550679321dc8664fa11ccfd775a17cf65))
* cssnano to v9.2.0 ([70ee058](https://github.com/tf2pickup-org/tf2pickup/commit/70ee058159cdf73d1f1b74ad1897f84bf9d3b8cf))
* cssnano to v9.2.2 ([aba58ea](https://github.com/tf2pickup-org/tf2pickup/commit/aba58ea6f563688deab2ae9b95a1b64907e08784))
* cssnano to v9.3.1 ([604c46b](https://github.com/tf2pickup-org/tf2pickup/commit/604c46b6a282a56ac3a655d489bbaec0079d9d72))
* cssnano to v9.3.2 ([#899](https://github.com/tf2pickup-org/tf2pickup/issues/899)) ([86ac759](https://github.com/tf2pickup-org/tf2pickup/commit/86ac7595aaf34f1a2be59a9e571ca6dac2e3e113))
* cssnano to v9.9.0 ([f64c434](https://github.com/tf2pickup-org/tf2pickup/commit/f64c4348df6969cbfbffaeafa91276751be4e739))
* dotenv to v18.0.6 ([5a76b19](https://github.com/tf2pickup-org/tf2pickup/commit/5a76b19f09ca66e70ae3bc68342676ccd2b7e292))
* dotenv to v18.0.7 ([a8dce6f](https://github.com/tf2pickup-org/tf2pickup/commit/a8dce6f03d379fe8bde0ea7192a8f075ec507899))
* dotenv to v18.0.8 ([638535c](https://github.com/tf2pickup-org/tf2pickup/commit/638535cf8525a51d46b14f0c74c62d1e0d79c629))
* dotenv to v18.0.9 ([4abda75](https://github.com/tf2pickup-org/tf2pickup/commit/4abda750b34055ed3162028ab7c9266a06dbf64c))
* fastify to v5.12.7 ([c0930a0](https://github.com/tf2pickup-org/tf2pickup/commit/c0930a0615ea6a0dbcd9557558cd8da4108c4f0e))
* fastify-plugin to v6.0.1 ([fdf6b86](https://github.com/tf2pickup-org/tf2pickup/commit/fdf6b865ae6cdf0dcd3c0ec4feb5f3745b834186))
* marked to v18.1.0 ([4ab5b61](https://github.com/tf2pickup-org/tf2pickup/commit/4ab5b61292ad6d86ed8ad4c41f59093ba89914d5))
* marked to v18.1.1 ([1e50875](https://github.com/tf2pickup-org/tf2pickup/commit/1e508751e7f79178a72a5e4d42c36d7316924fbb))
* mime to v4.1.1 ([316364d](https://github.com/tf2pickup-org/tf2pickup/commit/316364d0d76b3e9e05d124b43387eed6cd15ba3b))
* motion to v13.5.1 ([f467172](https://github.com/tf2pickup-org/tf2pickup/commit/f4671723f7ac33978d4faab664409fe6f4f93f10))
* nanoid to v6.0.2 ([86d015e](https://github.com/tf2pickup-org/tf2pickup/commit/86d015e8dd7499ff9f818e17a4090c54f0649fed))
* opentelemetry-js monorepo ([7caeb5e](https://github.com/tf2pickup-org/tf2pickup/commit/7caeb5e28426ebd856f59811e9ae2b65555522af))
* opentelemetry-js-contrib monorepo ([299dc92](https://github.com/tf2pickup-org/tf2pickup/commit/299dc92be7c66b673fff7b8040cc00f851514ec0))
* pino to v10.4.0 ([124ce74](https://github.com/tf2pickup-org/tf2pickup/commit/124ce74ed17bd1205ca55584465ddc69256b464e))
* postcss to v8.5.29 ([48e7340](https://github.com/tf2pickup-org/tf2pickup/commit/48e73401346eafd8274fcf6d0d651df36d7018ef))
* postcss to v8.5.30 ([#907](https://github.com/tf2pickup-org/tf2pickup/issues/907)) ([c05dc52](https://github.com/tf2pickup-org/tf2pickup/commit/c05dc52115f0c36543d8276dd3d72f62ab50c874))
* postcss to v8.5.31 ([2b4bbcc](https://github.com/tf2pickup-org/tf2pickup/commit/2b4bbcc3f69823c1e48578780378d1c4aec4e78e))
* postcss-import to v17.0.1 ([#908](https://github.com/tf2pickup-org/tf2pickup/issues/908)) ([3664989](https://github.com/tf2pickup-org/tf2pickup/commit/3664989b268008cdfab22d38910982bb4662beb3))
* postcss-nested to v9 ([#909](https://github.com/tf2pickup-org/tf2pickup/issues/909)) ([0cc3b21](https://github.com/tf2pickup-org/tf2pickup/commit/0cc3b218b9e3e3e3f1ccaa260a769da6cd407e4a))
* sanitize-html to v2.18.1 ([7291cdf](https://github.com/tf2pickup-org/tf2pickup/commit/7291cdfacd4d86dd8b83628bb0ffe1357f16a062))
* zod to v4.6.7 ([eb9470f](https://github.com/tf2pickup-org/tf2pickup/commit/eb9470f35f28d0e4861a901a04a959a431a3e3d4))

## [4.23.15](https://github.com/tf2pickup-org/tf2pickup/compare/4.23.14...4.23.15) (2026-10-05)

### Dependencies

* @fastify/otel to v0.21.1 ([#894](https://github.com/tf2pickup-org/tf2pickup/issues/894)) ([d9dfe60](https://github.com/tf2pickup-org/tf2pickup/commit/d9dfe60e9f6694d207800644153dcc4ca7068cb6)), closes [#8203](https://github.com/tf2pickup-org/tf2pickup/issues/8203)
* @fastify/sensible to v6.0.6 ([42b2101](https://github.com/tf2pickup-org/tf2pickup/commit/42b21013a37bfd23b15edca22ae5ab2e912382ce))
* @fastify/static to v10.1.5 ([69d462a](https://github.com/tf2pickup-org/tf2pickup/commit/69d462af7ffcfde5b2d4a977bedff32b92655166))
* @napi-rs/canvas to v1.0.10 ([553f668](https://github.com/tf2pickup-org/tf2pickup/commit/553f668f9654b1f8bcfa41e2abfeb9bfe7c4bb7c))
* cssnano to v9.1.1 ([88ef243](https://github.com/tf2pickup-org/tf2pickup/commit/88ef243caa966bcbb5f1fe71dc96c660235733ee))
* cssnano to v9.1.2 ([dc7c97f](https://github.com/tf2pickup-org/tf2pickup/commit/dc7c97f985a06782ec8d4ce3a221f393b961ccfb))
* csv-parse to v7.0.3 ([d27758c](https://github.com/tf2pickup-org/tf2pickup/commit/d27758cb1e5a7a57a3867763c74af835cf58dc1a))
* csv-stringify to v6.9.0 ([0923940](https://github.com/tf2pickup-org/tf2pickup/commit/092394064460ddd70bbb8aea8bd4f13b5b86e47e))
* dotenv to v18.0.4 ([469de96](https://github.com/tf2pickup-org/tf2pickup/commit/469de968ff5f54916ea50e478e83bbf9b711aff9))
* dotenv to v18.0.5 ([#892](https://github.com/tf2pickup-org/tf2pickup/issues/892)) ([b381c9e](https://github.com/tf2pickup-org/tf2pickup/commit/b381c9efa5162e126f18b6cf246624915acd42ff))
* mongodb to v7.7.0 ([4ec5477](https://github.com/tf2pickup-org/tf2pickup/commit/4ec5477640a78aaabd21c2194971dc7dc3962150))
* motion to v13.4.4 ([cb9b2d4](https://github.com/tf2pickup-org/tf2pickup/commit/cb9b2d4ace88395ce152506e553f88ee0892894f))
* motion to v13.4.6 ([#891](https://github.com/tf2pickup-org/tf2pickup/issues/891)) ([f2f1517](https://github.com/tf2pickup-org/tf2pickup/commit/f2f1517c84bd78d6c7e889cd748c47d7c3ca0091))
* motion to v13.5.0 ([d74e143](https://github.com/tf2pickup-org/tf2pickup/commit/d74e14353bffab26e384c7429170421f34253deb))
* sanitize-html to v2.18.0 ([e6b9142](https://github.com/tf2pickup-org/tf2pickup/commit/e6b9142e65bf08491075743f4c53ee4755939132))
* ws to v8.22.0 ([6d9441a](https://github.com/tf2pickup-org/tf2pickup/commit/6d9441ac11dcaca29b01eb3cd884bc25e66c0895))

## [4.23.14](https://github.com/tf2pickup-org/tf2pickup/compare/4.23.13...4.23.14) (2026-09-28)

### Bug Fixes

* **queue:** cancel the ready-up timeouts when the queue is unreadied ([#869](https://github.com/tf2pickup-org/tf2pickup/issues/869)) ([b0de139](https://github.com/tf2pickup-org/tf2pickup/commit/b0de1399e2f8220e42ae97ef489bc46c322d7786)), closes [#868](https://github.com/tf2pickup-org/tf2pickup/issues/868)

### Dependencies

* @fastify/multipart to v10.1.2 ([9b8c000](https://github.com/tf2pickup-org/tf2pickup/commit/9b8c0009ffae4013686c49127da5a52b8cdd5954))
* @fastify/secure-session to v8.4.0 ([20738b8](https://github.com/tf2pickup-org/tf2pickup/commit/20738b8b4d0a3ef9543d0f9551f072f6cf8271c0))
* @fastify/websocket to v11.3.1 ([#851](https://github.com/tf2pickup-org/tf2pickup/issues/851)) ([4a6d20f](https://github.com/tf2pickup-org/tf2pickup/commit/4a6d20f7d89399285eecfd977f68eec2daccf521)), closes [#8203](https://github.com/tf2pickup-org/tf2pickup/issues/8203)
* dotenv to v18.0.1 ([#853](https://github.com/tf2pickup-org/tf2pickup/issues/853)) ([163db9f](https://github.com/tf2pickup-org/tf2pickup/commit/163db9f4bf076d4fca2f979e259a08019e995a16))
* dotenv to v18.0.3 ([dd3b592](https://github.com/tf2pickup-org/tf2pickup/commit/dd3b592a82e4d69d4a80ccf5aef22f25566093cf))
* htmx.org to v2.0.11 ([3ac4d83](https://github.com/tf2pickup-org/tf2pickup/commit/3ac4d8329b86b2b829bce4a4ba8a105a9f0859fd))
* marked to v18.0.14 ([e42b232](https://github.com/tf2pickup-org/tf2pickup/commit/e42b2323ee3f149029ef6059e2ae6669e12d2eb8))
* motion to v13.4.0 ([#857](https://github.com/tf2pickup-org/tf2pickup/issues/857)) ([c371245](https://github.com/tf2pickup-org/tf2pickup/commit/c371245fa73a95de06c4163f5b2298f7006ce9d1))
* motion to v13.4.1 ([#873](https://github.com/tf2pickup-org/tf2pickup/issues/873)) ([81b150d](https://github.com/tf2pickup-org/tf2pickup/commit/81b150da697fc6292d87bddd4bfa817668ecb2d5))
* motion to v13.4.2 ([66c776c](https://github.com/tf2pickup-org/tf2pickup/commit/66c776c8551d099ef2ca1e259481c1a279c88bfb))
* motion to v13.4.3 ([ec46bf8](https://github.com/tf2pickup-org/tf2pickup/commit/ec46bf89364e51958b794cac37f8e64bd5ec9a20))
* type-fest to v5.10.0 ([0032a18](https://github.com/tf2pickup-org/tf2pickup/commit/0032a188a39bf2aceda2967de8ee878dc6f3bc38))

## [4.23.13](https://github.com/tf2pickup-org/tf2pickup/compare/4.23.12...4.23.13) (2026-09-21)

### Bug Fixes

* avoid blocking startup on player connection sync ([#849](https://github.com/tf2pickup-org/tf2pickup/issues/849)) ([bd48661](https://github.com/tf2pickup-org/tf2pickup/commit/bd48661a3e8ede9a16eb558e3111cfc92745d0f5))

### Dependencies

* @fastify/static to v10.1.4 ([bf469ed](https://github.com/tf2pickup-org/tf2pickup/commit/bf469ed8b414b032d868608b4f1ce06e59052d15))
* cssnano to v9.0.5 ([0f2fa8b](https://github.com/tf2pickup-org/tf2pickup/commit/0f2fa8be937f7b7f3d85592d0d75357d5137cdd7))
* dotenv to v18 ([#848](https://github.com/tf2pickup-org/tf2pickup/issues/848)) ([cb28f54](https://github.com/tf2pickup-org/tf2pickup/commit/cb28f54004c476133aad19aa2541f78bbbb6c4ab))
* fastify to v5.12.5 ([#846](https://github.com/tf2pickup-org/tf2pickup/issues/846)) ([f95612d](https://github.com/tf2pickup-org/tf2pickup/commit/f95612de2b51fd55238e158622890f0447c997d8))
* marked to v18.0.13 ([c3ff7ba](https://github.com/tf2pickup-org/tf2pickup/commit/c3ff7bad0f10cecdec7195b1667f14dd10e5105f))
* zod to v4.6.2 ([#844](https://github.com/tf2pickup-org/tf2pickup/issues/844)) ([4fb68d4](https://github.com/tf2pickup-org/tf2pickup/commit/4fb68d48e53f28dbe94b663fcf43ad58d1b7067f))
* zod to v4.6.4 ([#845](https://github.com/tf2pickup-org/tf2pickup/issues/845)) ([d5614a8](https://github.com/tf2pickup-org/tf2pickup/commit/d5614a85520480ff7e2ffadb5ce5fcf4d4483a76))

## [4.23.12](https://github.com/tf2pickup-org/tf2pickup/compare/4.23.11...4.23.12) (2026-09-14)

### Dependencies

* @fastify/accepts to v5.0.6 ([6e8732f](https://github.com/tf2pickup-org/tf2pickup/commit/6e8732ffd0bb22dd555dc8603df19b637065586e))
* @napi-rs/canvas to v1.0.9 ([8e840a5](https://github.com/tf2pickup-org/tf2pickup/commit/8e840a559e971fa1a5fde01f8f1c69526a287c25))
* cssnano to v9.0.4 ([fb5a5c6](https://github.com/tf2pickup-org/tf2pickup/commit/fb5a5c6613ef4d248b56f3d4b049e4a73c1f5002))
* fastify to v5.12.4 ([4123003](https://github.com/tf2pickup-org/tf2pickup/commit/412300324da2e3d77af0b72502f660b0ff964659))
* marked to v18.0.12 ([aa128d6](https://github.com/tf2pickup-org/tf2pickup/commit/aa128d64b9616c7c420d14b284e5721cd7faf6d4))
* openid to v2.0.18 ([#843](https://github.com/tf2pickup-org/tf2pickup/issues/843)) ([bcbe6f1](https://github.com/tf2pickup-org/tf2pickup/commit/bcbe6f199d127dfcd2d99ebcf366cefc0de508e2))
* zod to v4.6.1 ([77cb546](https://github.com/tf2pickup-org/tf2pickup/commit/77cb5466a52da2940fd1508af4a902f6eff19a14))

## [4.23.11](https://github.com/tf2pickup-org/tf2pickup/compare/4.23.10...4.23.11) (2026-09-10)

### Bug Fixes

* make the mumble bot username configurable ([#841](https://github.com/tf2pickup-org/tf2pickup/issues/841)) ([34a9512](https://github.com/tf2pickup-org/tf2pickup/commit/34a95123b0b80167cb3499513310a90a36cd37c5))

### Dependencies

* @fastify/accepts to v5.0.5 ([#838](https://github.com/tf2pickup-org/tf2pickup/issues/838)) ([2850470](https://github.com/tf2pickup-org/tf2pickup/commit/2850470df4a26e59b37b34ab9b0cc3d3735879cd)), closes [#8203](https://github.com/tf2pickup-org/tf2pickup/issues/8203)
* @fastify/otel to v0.21.0 ([218d9f6](https://github.com/tf2pickup-org/tf2pickup/commit/218d9f6adf812bbff5c34b324510104395bbec4f))
* cssnano to v9.0.3 ([d341661](https://github.com/tf2pickup-org/tf2pickup/commit/d34166106d3f5430c18a825a47fae9660c06f480))
* fastify to v5.12.3 ([#837](https://github.com/tf2pickup-org/tf2pickup/issues/837)) ([499f9bf](https://github.com/tf2pickup-org/tf2pickup/commit/499f9bfb6d97f25708d34c6b99e8b927e0c84439))

## [4.23.10](https://github.com/tf2pickup-org/tf2pickup/compare/4.23.9...4.23.10) (2026-09-07)

### Dependencies

* cssnano to v9.0.1 ([a042e78](https://github.com/tf2pickup-org/tf2pickup/commit/a042e7898ae1a57ee7176bd10424cb12d441848a))
* cssnano to v9.0.2 ([4b42afa](https://github.com/tf2pickup-org/tf2pickup/commit/4b42afae0010291afa345cd364b342dc5979f269))
* motion to v13.2.0 ([#835](https://github.com/tf2pickup-org/tf2pickup/issues/835)) ([8341838](https://github.com/tf2pickup-org/tf2pickup/commit/83418380f571eba9a8c574f8ff8456634f5d6c03))
* opentelemetry-js monorepo ([97eb301](https://github.com/tf2pickup-org/tf2pickup/commit/97eb30181fcb643a817db3352557477691b0a8f7))
* opentelemetry-js-contrib monorepo ([#833](https://github.com/tf2pickup-org/tf2pickup/issues/833)) ([4fa0708](https://github.com/tf2pickup-org/tf2pickup/commit/4fa0708e076dafac6d4218842066ea25bf1da783)), closes [#8203](https://github.com/tf2pickup-org/tf2pickup/issues/8203) [#8203](https://github.com/tf2pickup-org/tf2pickup/issues/8203)
* postcss to v8.5.28 ([a47ec20](https://github.com/tf2pickup-org/tf2pickup/commit/a47ec20a9f30e0004fc097c61ab642a6a542568e))
* type-fest to v5.9.0 ([9599f2a](https://github.com/tf2pickup-org/tf2pickup/commit/9599f2a8f96b311219516224c549388a756332d4))
* zod to v4.5.2 ([e2f54fc](https://github.com/tf2pickup-org/tf2pickup/commit/e2f54fc02ada50fdc1bdb06dd764a190a3a76ba9))
* zod to v4.5.4 ([f4905ce](https://github.com/tf2pickup-org/tf2pickup/commit/f4905ceb09eb6795bd0bef0ce9acc66c8e746a16))

## [4.23.9](https://github.com/tf2pickup-org/tf2pickup/compare/4.23.8...4.23.9) (2026-08-31)

### Dependencies

* cssnano to v8.0.10 ([e7a463d](https://github.com/tf2pickup-org/tf2pickup/commit/e7a463de2d64f26ef2479e4de7abb44acd1f2de4))
* cssnano to v8.0.9 ([14ff1a0](https://github.com/tf2pickup-org/tf2pickup/commit/14ff1a00f9093e804de032af38a051209dfaec24))
* cssnano to v9 ([#828](https://github.com/tf2pickup-org/tf2pickup/issues/828)) ([e0096af](https://github.com/tf2pickup-org/tf2pickup/commit/e0096afc1b7f78a6703ed95cba22e5156f401cb9))
* declare the otlp metric exporter and pin pnpm ([#830](https://github.com/tf2pickup-org/tf2pickup/issues/830)) ([f974118](https://github.com/tf2pickup-org/tf2pickup/commit/f97411849f74c00d157a5ed8eea6f6ae681f2501)), closes [#381](https://github.com/tf2pickup-org/tf2pickup/issues/381)
* es-toolkit to v1.52.0 ([cd4a852](https://github.com/tf2pickup-org/tf2pickup/commit/cd4a85276ad3eadb65f87141e77219faa19b7544))
* marked to v18.0.11 ([cb13a50](https://github.com/tf2pickup-org/tf2pickup/commit/cb13a50b5e263aa350ff6494da50255d4daae2f5))
* mongodb to v7.6.0 ([89822e7](https://github.com/tf2pickup-org/tf2pickup/commit/89822e74ba50f5118b1a1d5462bc1b661c026f88))

## [4.23.8](https://github.com/tf2pickup-org/tf2pickup/compare/4.23.7...4.23.8) (2026-08-27)

### Bug Fixes

* **docker:** add HEALTHCHECK to the production image ([#818](https://github.com/tf2pickup-org/tf2pickup/issues/818)) ([9cea05c](https://github.com/tf2pickup-org/tf2pickup/commit/9cea05c905ef7dadacab2d41546560c3fd6b37b1))

### Dependencies

* @napi-rs/canvas to v1.0.8 ([d899714](https://github.com/tf2pickup-org/tf2pickup/commit/d89971469773fcaf7c571df46186f1433c829d17))

## [4.23.7](https://github.com/tf2pickup-org/tf2pickup/compare/4.23.6...4.23.7) (2026-08-26)

### Bug Fixes

* **games:** record game outcome in one owner to order ELO before stats ([#813](https://github.com/tf2pickup-org/tf2pickup/issues/813)) ([82d25c4](https://github.com/tf2pickup-org/tf2pickup/commit/82d25c40aef5943f5552a5a3aa5c9a6eb38dd677))

## [4.23.6](https://github.com/tf2pickup-org/tf2pickup/compare/4.23.5...4.23.6) (2026-08-26)

### Bug Fixes

* **admin:** require admin role on unprotected admin routes ([#810](https://github.com/tf2pickup-org/tf2pickup/issues/810)) ([59e9d40](https://github.com/tf2pickup-org/tf2pickup/commit/59e9d40f3331c946a1aafcbcd348f4c510d66644))
* **games:** add a cooldown levels configurator to the admin games page ([#806](https://github.com/tf2pickup-org/tf2pickup/issues/806)) ([a53f7a9](https://github.com/tf2pickup-org/tf2pickup/commit/a53f7a9dd5e60e97559e6def8ba5eb5fd2195887))
* **players:** drop legacy unique index on players.name ([#811](https://github.com/tf2pickup-org/tf2pickup/issues/811)) ([4e6d104](https://github.com/tf2pickup-org/tf2pickup/commit/4e6d1042c7967a4a1c119ba71ae5ee604c35d05d))

### Dependencies

* cssnano to v8.0.8 ([8101512](https://github.com/tf2pickup-org/tf2pickup/commit/8101512385cdb449bf2e342b2d24707545707f67))

## [4.23.5](https://github.com/tf2pickup-org/tf2pickup/compare/4.23.4...4.23.5) (2026-08-25)

### Bug Fixes

* **discord:** guard null channel parent in admin guild config ([#804](https://github.com/tf2pickup-org/tf2pickup/issues/804)) ([cabc926](https://github.com/tf2pickup-org/tf2pickup/commit/cabc926f38d4eaccbb6a05d5f6d251462b6874d2))
* **games:** stack the sensitive-data toggle full-width on mobile ([#803](https://github.com/tf2pickup-org/tf2pickup/issues/803)) ([ef19eeb](https://github.com/tf2pickup-org/tf2pickup/commit/ef19eeb9d4e73a5cb9042f2fbfbaae540bf47739))

## [4.23.4](https://github.com/tf2pickup-org/tf2pickup/compare/4.23.3...4.23.4) (2026-08-24)

### Dependencies

* @fastify/helmet to v13.1.1 ([2fc0d5e](https://github.com/tf2pickup-org/tf2pickup/commit/2fc0d5e0bf584bc1882c5291a11400170174af22))
* @fastify/multipart to v10.1.1 ([a3af4cc](https://github.com/tf2pickup-org/tf2pickup/commit/a3af4cca227fbed0c5b90004faf8c5d43d4ec65b))
* @napi-rs/canvas to v1.0.7 ([9d2fa2d](https://github.com/tf2pickup-org/tf2pickup/commit/9d2fa2d9185c666bec86c92cbf27dfa53493722f))
* cssnano to v8.0.6 ([#802](https://github.com/tf2pickup-org/tf2pickup/issues/802)) ([98f9a8e](https://github.com/tf2pickup-org/tf2pickup/commit/98f9a8e4308d7d48d1fe084a84ed879a3c5820a6))
* cssnano to v8.0.7 ([68245b2](https://github.com/tf2pickup-org/tf2pickup/commit/68245b27fbb29e08e77870108223074977216324))
* es-toolkit to v1.51.0 ([b20fa7c](https://github.com/tf2pickup-org/tf2pickup/commit/b20fa7ccc4758f336be0378237b6c7c8c1c8d814))
* fastify to v5.12.1 ([016ead5](https://github.com/tf2pickup-org/tf2pickup/commit/016ead56bd28d2884953837f3c7fb01d41959306))
* marked to v18.0.10 ([c2f943e](https://github.com/tf2pickup-org/tf2pickup/commit/c2f943ec4eee2d9666bcbc0bd3e3cda5561ca96d))
* motion to v13.1.1 ([1e06d32](https://github.com/tf2pickup-org/tf2pickup/commit/1e06d328719c068e932041cd11fb6d6ca0fa1540))

## [4.23.3](https://github.com/tf2pickup-org/tf2pickup/compare/4.23.2...4.23.3) (2026-08-18)

### Bug Fixes

* **queue:** animate map vote selection border and percentages ([#801](https://github.com/tf2pickup-org/tf2pickup/issues/801)) ([e7a6281](https://github.com/tf2pickup-org/tf2pickup/commit/e7a62813e37411db66092cc1d6b756e7c2c9f589))

### Dependencies

* opentelemetry-js monorepo ([#727](https://github.com/tf2pickup-org/tf2pickup/issues/727)) ([4b64c93](https://github.com/tf2pickup-org/tf2pickup/commit/4b64c93a3a17ab91ca9a3c9db1ed309246880f78)), closes [#8203](https://github.com/tf2pickup-org/tf2pickup/issues/8203)
* postcss-import to v17 ([#800](https://github.com/tf2pickup-org/tf2pickup/issues/800)) ([7c2445d](https://github.com/tf2pickup-org/tf2pickup/commit/7c2445d13be724b7a0a59df401b0022dbc22a9b7))

## [4.23.2](https://github.com/tf2pickup-org/tf2pickup/compare/4.23.1...4.23.2) (2026-08-17)

### Bug Fixes

* **games:** surface game server assignment errors in the reassign dialog ([#799](https://github.com/tf2pickup-org/tf2pickup/issues/799)) ([8089eef](https://github.com/tf2pickup-org/tf2pickup/commit/8089eef71220e7d89b5b41ef217686e058611598)), closes [#798](https://github.com/tf2pickup-org/tf2pickup/issues/798)
* **maps:** trim whitespace from map pool names on save ([#798](https://github.com/tf2pickup-org/tf2pickup/issues/798)) ([ce660cc](https://github.com/tf2pickup-org/tf2pickup/commit/ce660cc987015474d90ea11935a51c43ded901a6))

### Dependencies

* @fastify/flash to v6.0.5 ([268f005](https://github.com/tf2pickup-org/tf2pickup/commit/268f005e9c5b14ddf22d772b4bfbef28639bb743))
* @napi-rs/canvas to v1.0.6 ([e2f0774](https://github.com/tf2pickup-org/tf2pickup/commit/e2f07749b7ede8611b99da1759f9899fa487dd61))
* fastify to v5.12.0 ([2b90629](https://github.com/tf2pickup-org/tf2pickup/commit/2b9062976c8f7d862643290e8dd0927c84477dfc))
* sanitize-html to v2.17.7 ([0dbb5d5](https://github.com/tf2pickup-org/tf2pickup/commit/0dbb5d5b9b0a27fea82d9dbb4d3fcd472a522d1f))

## [4.23.1](https://github.com/tf2pickup-org/tf2pickup/compare/4.23.0...4.23.1) (2026-08-16)

### Bug Fixes

* **games:** verify player connection before auto-substituting ([#793](https://github.com/tf2pickup-org/tf2pickup/issues/793)) ([f2fb868](https://github.com/tf2pickup-org/tf2pickup/commit/f2fb868ebed02a1cc0536f7b0512181f8a77e392))
* **statistics:** align weekday labels in game activity chart ([#789](https://github.com/tf2pickup-org/tf2pickup/issues/789)) ([e9deec7](https://github.com/tf2pickup-org/tf2pickup/commit/e9deec7cdb2b644cad6be6dca88c722933f45b07))

### Dependencies

* @fastify/autoload to v6.5.0 ([81f9f48](https://github.com/tf2pickup-org/tf2pickup/commit/81f9f482f5c45207f4be173ef25dcd48a07b9dc5))
* @fastify/flash to v6.0.4 ([268c5fa](https://github.com/tf2pickup-org/tf2pickup/commit/268c5fac4df62e38d5068c95cb0dcba589772ba6))
* @fastify/formbody to v9 ([#790](https://github.com/tf2pickup-org/tf2pickup/issues/790)) ([ee7132c](https://github.com/tf2pickup-org/tf2pickup/commit/ee7132c8d979110abaf1af249bd95bc588093c70)), closes [#8203](https://github.com/tf2pickup-org/tf2pickup/issues/8203)
* @fastify/rate-limit to v11.2.0 ([f75162c](https://github.com/tf2pickup-org/tf2pickup/commit/f75162c6180dc91c9c9b867b9af5c69a953a18d0))
* @fastify/sensible to v6.0.5 ([459ee8e](https://github.com/tf2pickup-org/tf2pickup/commit/459ee8e0ec40d7d0da1d00e41b225e1fdb8e8ca2))
* @fastify/static to v10.1.3 ([5f00d0b](https://github.com/tf2pickup-org/tf2pickup/commit/5f00d0b1b4721f4884183974c42948e8590db345))
* @napi-rs/canvas to v1.0.3 ([a229f1d](https://github.com/tf2pickup-org/tf2pickup/commit/a229f1d2f29ff2555acb1de095773d3bd6243cb8))
* @napi-rs/canvas to v1.0.5 ([a9f98e0](https://github.com/tf2pickup-org/tf2pickup/commit/a9f98e07444edd7397d7ac52e1edaea271e65bd7))
* cssnano to v8.0.3 ([130916f](https://github.com/tf2pickup-org/tf2pickup/commit/130916f15117f7a9f1700ab8911411e5ba7fb4a8))
* cssnano to v8.0.4 ([b889cf3](https://github.com/tf2pickup-org/tf2pickup/commit/b889cf358349e70f9bad14375d45e90f7af76f2f))
* cssnano to v8.0.5 ([e28b86a](https://github.com/tf2pickup-org/tf2pickup/commit/e28b86a8f0b32767e4e92af6b18664ea182c7001))
* csv-parse to v7.0.2 ([95c8be3](https://github.com/tf2pickup-org/tf2pickup/commit/95c8be3316993ea96d1968ce33d76472c8103151))
* csv-stringify to v6.8.2 ([ecdf25a](https://github.com/tf2pickup-org/tf2pickup/commit/ecdf25a02b0f2aa2d8a528a8ea5719962eee3525))
* csv-stringify to v6.8.3 ([eafa891](https://github.com/tf2pickup-org/tf2pickup/commit/eafa8913f2811741d666f7fc9dfc242b97ac1048))
* es-toolkit to v1.50.0 ([#763](https://github.com/tf2pickup-org/tf2pickup/issues/763)) ([402f734](https://github.com/tf2pickup-org/tf2pickup/commit/402f734f837c001139c965768b3815e6a2d63965))
* esbuild to v0.28.2 ([5f328f2](https://github.com/tf2pickup-org/tf2pickup/commit/5f328f2112a38299e80f2ad5ceee48178823d940))
* fastify to v5.11.0 ([9d14094](https://github.com/tf2pickup-org/tf2pickup/commit/9d14094d9d4c069df13b9148d4c75d0000d0608d))
* fastify to v5.11.2 ([#780](https://github.com/tf2pickup-org/tf2pickup/issues/780)) ([2bbdcdd](https://github.com/tf2pickup-org/tf2pickup/commit/2bbdcddfa9ecde5a39a1c9af4605659529809ba5))
* fastify to v5.11.3 ([63b6997](https://github.com/tf2pickup-org/tf2pickup/commit/63b69971d52d8faaa94a0509510e836369adfba9))
* marked to v18.0.9 ([#783](https://github.com/tf2pickup-org/tf2pickup/issues/783)) ([96f9905](https://github.com/tf2pickup-org/tf2pickup/commit/96f99050b6c47a757bfef5f67ee26384f5d5e56f))
* motion to v12.43.0 ([#773](https://github.com/tf2pickup-org/tf2pickup/issues/773)) ([421cf9c](https://github.com/tf2pickup-org/tf2pickup/commit/421cf9cdab0df3a80b0959e21fcfee20c7440983))
* motion to v13 ([#787](https://github.com/tf2pickup-org/tf2pickup/issues/787)) ([b6ad120](https://github.com/tf2pickup-org/tf2pickup/commit/b6ad12004cf76c2efbf316ae04239fe1ef065453))
* motion to v13.1.0 ([0c2b2b5](https://github.com/tf2pickup-org/tf2pickup/commit/0c2b2b50e1d2f768be4a2c053bc388f23717fb55))
* nanoid to v6.0.1 ([#781](https://github.com/tf2pickup-org/tf2pickup/issues/781)) ([a26b8a4](https://github.com/tf2pickup-org/tf2pickup/commit/a26b8a42791eb6616dad6aef4bb43bd0865ed355))
* postcss to v8.5.23 ([73d50ef](https://github.com/tf2pickup-org/tf2pickup/commit/73d50efaa2ea183086aab58ef7b418c701add59c))
* postcss to v8.5.24 ([c560796](https://github.com/tf2pickup-org/tf2pickup/commit/c56079623dd9f2a0be626d4cd84aaa2ad1e19105))
* postcss to v8.5.25 ([91ab5a7](https://github.com/tf2pickup-org/tf2pickup/commit/91ab5a7f7ef667eccf178cb4b9dec7d88f14655e))
* postcss to v8.5.26 ([cfa80c4](https://github.com/tf2pickup-org/tf2pickup/commit/cfa80c4608aafd5f44fee425fb49f46b9e17188c))
* postcss-import to v16.2.0 ([292b86c](https://github.com/tf2pickup-org/tf2pickup/commit/292b86c3271497bc095843bc928894a8614b0316))
* postcss-nested to v8 ([#774](https://github.com/tf2pickup-org/tf2pickup/issues/774)) ([c8f75fa](https://github.com/tf2pickup-org/tf2pickup/commit/c8f75fab044ad94dbccd9034238b868c0389ccf0))
* ws to v8.21.2 ([#784](https://github.com/tf2pickup-org/tf2pickup/issues/784)) ([3567b36](https://github.com/tf2pickup-org/tf2pickup/commit/3567b36d1983f0c4db74394630e9012670ba76b5))
* ws to v8.21.3 ([d237327](https://github.com/tf2pickup-org/tf2pickup/commit/d2373275d26878d695c9a8d0de3232937dc52f0b))

# [4.23.0](https://github.com/tf2pickup-org/tf2pickup/compare/4.22.2...4.23.0) (2026-07-27)


### Bug Fixes

* **deps:** update opentelemetry-js-contrib monorepo ([c671194](https://github.com/tf2pickup-org/tf2pickup/commit/c6711947461335a8fea73bb7e993d171ced29b0f))


### Features

* **admin:** preview game server startup commands on games config page ([#755](https://github.com/tf2pickup-org/tf2pickup/issues/755)) ([0a80057](https://github.com/tf2pickup-org/tf2pickup/commit/0a800571c62ff4e365a59bc8adfdc3e25f215aeb))

## [4.22.2](https://github.com/tf2pickup-org/tf2pickup/compare/4.22.1...4.22.2) (2026-07-25)


### Bug Fixes

* **deps:** update dependency @fastify/static to v10.1.2 [security] ([e25364a](https://github.com/tf2pickup-org/tf2pickup/commit/e25364a252ff8d724ad1686c633b6f81d1db3aa7))
* **deps:** update dependency marked to v18.0.7 ([9d7d656](https://github.com/tf2pickup-org/tf2pickup/commit/9d7d656750541142f7a86dc13cfb3db4f9d89f38))
* **deps:** update dependency postcss to v8.5.21 ([4c9d670](https://github.com/tf2pickup-org/tf2pickup/commit/4c9d670351f410ab3f49841d3c8b20feba2e89e5))
* **deps:** update dependency postcss to v8.5.22 ([a27514d](https://github.com/tf2pickup-org/tf2pickup/commit/a27514da56d04d52b55c343206e66d6426279367))
* **games:** revert queue to waiting when game creation fails ([#758](https://github.com/tf2pickup-org/tf2pickup/issues/758)) ([993963a](https://github.com/tf2pickup-org/tf2pickup/commit/993963aadae0737e32fd98f9f04b23adca6acd20)), closes [#757](https://github.com/tf2pickup-org/tf2pickup/issues/757)
* **queue:** prevent launching the queue with vacated slots ([#757](https://github.com/tf2pickup-org/tf2pickup/issues/757)) ([0ada397](https://github.com/tf2pickup-org/tf2pickup/commit/0ada397c8440a23c0fbe2107847526f7cd90009b))

## [4.22.1](https://github.com/tf2pickup-org/tf2pickup/compare/4.22.0...4.22.1) (2026-07-23)


### Bug Fixes

* **deps:** update dependency postcss to v8.5.20 ([c271df0](https://github.com/tf2pickup-org/tf2pickup/commit/c271df02fadb8c2ab4e97f8ff2d6a43134ec4558))
* **telemetry:** report games30d instead of per-instance ratios ([#756](https://github.com/tf2pickup-org/tf2pickup/issues/756)) ([2bc0405](https://github.com/tf2pickup-org/tf2pickup/commit/2bc0405fcddf1081b3a027c08cd070a83fdce826))

# [4.22.0](https://github.com/tf2pickup-org/tf2pickup/compare/4.21.0...4.22.0) (2026-07-22)


### Bug Fixes

* **games:** make RCON console dialog work without 'unsafe-eval' CSP ([#753](https://github.com/tf2pickup-org/tf2pickup/issues/753)) ([dd10afd](https://github.com/tf2pickup-org/tf2pickup/commit/dd10afd6172047be14d858ea62bcae4be5467fa5)), closes [#735](https://github.com/tf2pickup-org/tf2pickup/issues/735) [#750](https://github.com/tf2pickup-org/tf2pickup/issues/750)
* **ui:** make admin panel and edit player views usable on mobile ([#751](https://github.com/tf2pickup-org/tf2pickup/issues/751)) ([8b7f7a2](https://github.com/tf2pickup-org/tf2pickup/commit/8b7f7a2cae1f3c3b6f4c2f7b2f50db098d2ad265))


### Features

* **players:** add staff page ([#752](https://github.com/tf2pickup-org/tf2pickup/issues/752)) ([b84ef03](https://github.com/tf2pickup-org/tf2pickup/commit/b84ef0357c55faf61f0b20ae38a993f16ecf88ac))

# [4.21.0](https://github.com/tf2pickup-org/tf2pickup/compare/4.20.6...4.21.0) (2026-07-21)


### Features

* **games:** RCON console for admins on the game page ([#735](https://github.com/tf2pickup-org/tf2pickup/issues/735)) ([bfb1bc5](https://github.com/tf2pickup-org/tf2pickup/commit/bfb1bc50a2ee1683e12d86779622e429b5f690bf))

## [4.20.6](https://github.com/tf2pickup-org/tf2pickup/compare/4.20.5...4.20.6) (2026-07-20)


### Bug Fixes

* **deps:** update dependency @fastify/etag to v6.2.0 ([9f607cf](https://github.com/tf2pickup-org/tf2pickup/commit/9f607cf3af0e92d042480378212e9caebb0d396d))
* **deps:** update dependency discord.js to v14.27.0 ([a823791](https://github.com/tf2pickup-org/tf2pickup/commit/a8237913258f7193039dc418f5640bd693bed647))
* **deps:** update tailwindcss monorepo to v4.3.3 ([b7f9a97](https://github.com/tf2pickup-org/tf2pickup/commit/b7f9a97db992589c6a1575bfb2273ab1f02494ec))
* remove 'unsafe-eval' from Content Security Policy ([#750](https://github.com/tf2pickup-org/tf2pickup/issues/750)) ([b5d848e](https://github.com/tf2pickup-org/tf2pickup/commit/b5d848e471ef4c82fa1d0af60bfab9d75bf11bcf))

## [4.20.5](https://github.com/tf2pickup-org/tf2pickup/compare/4.20.4...4.20.5) (2026-07-18)


### Bug Fixes

* **deps:** update dependency @fastify/otel to v0.20.1 ([bbe697c](https://github.com/tf2pickup-org/tf2pickup/commit/bbe697c1f2918dcd91246e25bac47c502db8755c))
* **deps:** update dependency fastify-disablecache to v5.0.1 ([ea3acd6](https://github.com/tf2pickup-org/tf2pickup/commit/ea3acd69692d5bb562f39732dda1f637b2949afc))
* **deps:** update dependency nanoid to v6 ([#746](https://github.com/tf2pickup-org/tf2pickup/issues/746)) ([dba449a](https://github.com/tf2pickup-org/tf2pickup/commit/dba449af54f82673328ff4ef5744198aaf1412f8))
* **deps:** update dependency postcss to v8.5.18 ([f41e2c6](https://github.com/tf2pickup-org/tf2pickup/commit/f41e2c61b52b018b2e2b1bb93976687d062a7a0d))
* **deps:** update dependency postcss to v8.5.19 ([005d156](https://github.com/tf2pickup-org/tf2pickup/commit/005d15624f0537bbaa5158f41e49d0f797a4a903))
* **deps:** update dependency ws to v8.21.1 ([1bbff7f](https://github.com/tf2pickup-org/tf2pickup/commit/1bbff7fd7cb6272f12eb5709d1c66b9b294d592c))
* **games:** detect mid-game match restarts and reset the score ([#739](https://github.com/tf2pickup-org/tf2pickup/issues/739)) ([8d7f318](https://github.com/tf2pickup-org/tf2pickup/commit/8d7f31805b1acd755ce665a9df58410d992665db))
* **telemetry:** track game reinitializations, server reassignments and ELO page renders ([#748](https://github.com/tf2pickup-org/tf2pickup/issues/748)) ([0b325cb](https://github.com/tf2pickup-org/tf2pickup/commit/0b325cb1d2ad7598dae82e7208780b8e9c154eaa))

## [4.20.4](https://github.com/tf2pickup-org/tf2pickup/compare/4.20.3...4.20.4) (2026-07-15)


### Bug Fixes

* **deps:** update dependency @fastify/static to v10 ([#742](https://github.com/tf2pickup-org/tf2pickup/issues/742)) ([5c91c40](https://github.com/tf2pickup-org/tf2pickup/commit/5c91c402712dd53a1618e2208b228c22622826f8))
* **deps:** update dependency @fastify/websocket to v11.3.0 ([e2f5d28](https://github.com/tf2pickup-org/tf2pickup/commit/e2f5d28658c940c56c095c7fbcb49932361e089b))
* **deps:** update dependency postcss to v8.5.17 ([9545223](https://github.com/tf2pickup-org/tf2pickup/commit/95452238a59a1cb43dffe7605ed575d0d723c053))
* player list layout on small screens ([#745](https://github.com/tf2pickup-org/tf2pickup/issues/745)) ([8d1349e](https://github.com/tf2pickup-org/tf2pickup/commit/8d1349e60feb4dcda3c4054db583fe7ae63d581c))
* verify log transmission before configuring the game server ([#734](https://github.com/tf2pickup-org/tf2pickup/issues/734)) ([eb7ce11](https://github.com/tf2pickup-org/tf2pickup/commit/eb7ce11eafdcc4f924952495a8241daf5b6685a4))

## [4.20.3](https://github.com/tf2pickup-org/tf2pickup/compare/4.20.2...4.20.3) (2026-07-14)


### Bug Fixes

* **deps:** update dependency sanitize-html to v2.17.6 ([da521d2](https://github.com/tf2pickup-org/tf2pickup/commit/da521d2d6acd0a8fe7528143897c254fccc4db88))
* **game-servers:** free static game servers when a game is reassigned ([#740](https://github.com/tf2pickup-org/tf2pickup/issues/740)) ([edf0eda](https://github.com/tf2pickup-org/tf2pickup/commit/edf0eda5df794604890b5c8f2e2fd6c449e17c3b)), closes [#6862](https://github.com/tf2pickup-org/tf2pickup/issues/6862) [#8](https://github.com/tf2pickup-org/tf2pickup/issues/8) [#6](https://github.com/tf2pickup-org/tf2pickup/issues/6) [#02](https://github.com/tf2pickup-org/tf2pickup/issues/02)

## [4.20.2](https://github.com/tf2pickup-org/tf2pickup/compare/4.20.1...4.20.2) (2026-07-13)


### Bug Fixes

* **deps:** update dependency discord.js to v14.26.5 ([6a0e3bd](https://github.com/tf2pickup-org/tf2pickup/commit/6a0e3bd1002f3aca0a9e728c146fce3f090c6046))
* **queue:** show ready-up dialog after page refresh ([#736](https://github.com/tf2pickup-org/tf2pickup/issues/736)) ([296a340](https://github.com/tf2pickup-org/tf2pickup/commit/296a3402ead4f33801f3ce3a18227a57c0ed21b0))

## [4.20.1](https://github.com/tf2pickup-org/tf2pickup/compare/4.20.0...4.20.1) (2026-07-13)


### Bug Fixes

* **deps:** update dependency @fastify/autoload to v6.4.0 ([715dcf5](https://github.com/tf2pickup-org/tf2pickup/commit/715dcf546434730fe7fd447a61559d29d6b872ba))
* **deps:** update dependency @fastify/helmet to v13.1.0 ([3d58bac](https://github.com/tf2pickup-org/tf2pickup/commit/3d58bacf7698359f680e47687e271e417574f80d))
* **deps:** update dependency @fastify/multipart to v10.1.0 ([a00796a](https://github.com/tf2pickup-org/tf2pickup/commit/a00796afee4b35a4cc732176f2900ff9d216b88e))
* **deps:** update dependency @fastify/otel to v0.20.0 ([#737](https://github.com/tf2pickup-org/tf2pickup/issues/737)) ([e8c508a](https://github.com/tf2pickup-org/tf2pickup/commit/e8c508adfe1ce49935cab86ad4edddf0602995fc))
* **deps:** update dependency @fastify/static to v9.3.0 ([1ff66ef](https://github.com/tf2pickup-org/tf2pickup/commit/1ff66efdfce5046b375344346a7124f04c606f9d))
* **deps:** update dependency marked to v18.0.6 ([88c640d](https://github.com/tf2pickup-org/tf2pickup/commit/88c640d5e05a618c2af87a67bb07778c5c756cce))
* **deps:** update dependency mongodb to v7.5.0 ([a4df013](https://github.com/tf2pickup-org/tf2pickup/commit/a4df0133aeb5e5099ad4f79f2dc36c4837bc7b9e))

# [4.20.0](https://github.com/tf2pickup-org/tf2pickup/compare/4.19.0...4.20.0) (2026-07-09)


### Features

* mark 1500 ELO as the balance target and open the ELO view to admins ([#732](https://github.com/tf2pickup-org/tf2pickup/issues/732)) ([8249589](https://github.com/tf2pickup-org/tf2pickup/commit/82495892ed834bf305e8ab365ef6ae3e3a13ee72))

# [4.19.0](https://github.com/tf2pickup-org/tf2pickup/compare/4.18.3...4.19.0) (2026-07-08)


### Bug Fixes

* **deps:** update dependency fastify to v5.10.0 ([1bb41fb](https://github.com/tf2pickup-org/tf2pickup/commit/1bb41fbac21f7fb45d7dbb89b3010207ac00c730))


### Features

* add ultiduo queue config ([#731](https://github.com/tf2pickup-org/tf2pickup/issues/731)) ([856ee85](https://github.com/tf2pickup-org/tf2pickup/commit/856ee85d23427de87c590160ceadf6b8fddfdd90)), closes [#728](https://github.com/tf2pickup-org/tf2pickup/issues/728)
* all-time game activity heatmap on the statistics page ([#730](https://github.com/tf2pickup-org/tf2pickup/issues/730)) ([1f35cad](https://github.com/tf2pickup-org/tf2pickup/commit/1f35cad4fe2fc74dff0de20c372b7ba8ee4f2a35))

## [4.18.3](https://github.com/tf2pickup-org/tf2pickup/compare/4.18.2...4.18.3) (2026-07-08)


### Bug Fixes

* **deps:** update dependency type-fest to v5.8.0 ([2ae6efa](https://github.com/tf2pickup-org/tf2pickup/commit/2ae6efa2d43d592cff06cef1f68dcd2d65ad0492))
* **deps:** update opentelemetry-js-contrib monorepo ([ccd9a51](https://github.com/tf2pickup-org/tf2pickup/commit/ccd9a5163be8a2785ef524fc075e81098ad65fde))
* harden against recon/injection activity from security review ([#728](https://github.com/tf2pickup-org/tf2pickup/issues/728)) ([de59644](https://github.com/tf2pickup-org/tf2pickup/commit/de596445c6fbfa77e0d92a4a6a253653ec4354e1))

## [4.18.2](https://github.com/tf2pickup-org/tf2pickup/compare/4.18.1...4.18.2) (2026-07-06)


### Bug Fixes

* **deps:** update dependency @napi-rs/canvas to v1.0.2 ([28f7af1](https://github.com/tf2pickup-org/tf2pickup/commit/28f7af176b29254e5ee75bb443d78b9526aebf68))
* **deps:** update dependency country-flag-icons to v1.6.20 ([773af2d](https://github.com/tf2pickup-org/tf2pickup/commit/773af2d8ef68a5dcb83607fcee324729fdaf69d2))
* **deps:** update dependency csv-parse to v7.0.1 ([0173b2b](https://github.com/tf2pickup-org/tf2pickup/commit/0173b2bf45f76e4221bcf33438fc41d9c4d6ac18))
* **deps:** update dependency csv-stringify to v6.8.1 ([68d021e](https://github.com/tf2pickup-org/tf2pickup/commit/68d021e6de8ab1c9fabbec593d73658f6b41e7ca))
* **deps:** update dependency fastify to v5.9.0 ([#723](https://github.com/tf2pickup-org/tf2pickup/issues/723)) ([9d93d1d](https://github.com/tf2pickup-org/tf2pickup/commit/9d93d1d074f14d0b5eb3d2e88dd8a4fee6df0829))
* **deps:** update dependency motion to v12.42.2 ([209d6ec](https://github.com/tf2pickup-org/tf2pickup/commit/209d6ecee5d8119ca6a2718c76018b45126f9f2f))
* **deps:** update dependency openid to v2.0.17 ([#724](https://github.com/tf2pickup-org/tf2pickup/issues/724)) ([6d9ad00](https://github.com/tf2pickup-org/tf2pickup/commit/6d9ad008ddee6a195d9c16779626aeeb2def9b4b))
* **deps:** update tailwindcss monorepo to v4.3.2 ([c109fa2](https://github.com/tf2pickup-org/tf2pickup/commit/c109fa2c1600dc542bb9dfd0da225ba5ee248bde))
* **html:** revamp mobile UI ([#725](https://github.com/tf2pickup-org/tf2pickup/issues/725)) ([448e9ad](https://github.com/tf2pickup-org/tf2pickup/commit/448e9adcb851803dfa9a79480164863731f476f1))

## [4.18.1](https://github.com/tf2pickup-org/tf2pickup/compare/4.18.0...4.18.1) (2026-07-02)


### Bug Fixes

* **deps:** pin dependency @napi-rs/canvas to v1.0.1 ([#721](https://github.com/tf2pickup-org/tf2pickup/issues/721)) ([ff1814c](https://github.com/tf2pickup-org/tf2pickup/commit/ff1814c7828caa71e04019be73cfe43f67981217))
* **queue:** warn Chrome users when the browser blocks the ready-up sound ([#722](https://github.com/tf2pickup-org/tf2pickup/issues/722)) ([d6cdc86](https://github.com/tf2pickup-org/tf2pickup/commit/d6cdc86770a552b8bd6976f7be1342f42db6d16f))

# [4.18.0](https://github.com/tf2pickup-org/tf2pickup/compare/4.17.2...4.18.0) (2026-07-02)


### Bug Fixes

* **deps:** update dependency @fastify/rate-limit to v11.1.0 ([110f8e5](https://github.com/tf2pickup-org/tf2pickup/commit/110f8e56c0373404ae08d5eb256c263aa25abc55))
* **deps:** update dependency postcss to v8.5.16 ([0ed0090](https://github.com/tf2pickup-org/tf2pickup/commit/0ed0090b385ef4500f6b88e3821307c5492cf128))


### Features

* **atlas:** report 30-day active players ([#720](https://github.com/tf2pickup-org/tf2pickup/issues/720)) ([2879cc7](https://github.com/tf2pickup-org/tf2pickup/commit/2879cc74e8dfea2fa6d065c81c4983bc2af62dee)), closes [tf2pickup-org/atlas#3](https://github.com/tf2pickup-org/atlas/issues/3)

## [4.17.2](https://github.com/tf2pickup-org/tf2pickup/compare/4.17.1...4.17.2) (2026-06-30)


### Bug Fixes

* **games:** prevent htmx from swallowing the join voice link ([#719](https://github.com/tf2pickup-org/tf2pickup/issues/719)) ([b418de7](https://github.com/tf2pickup-org/tf2pickup/commit/b418de71cf05c0e4dfd1482ca9e46f0b03caa8de))

## [4.17.1](https://github.com/tf2pickup-org/tf2pickup/compare/4.17.0...4.17.1) (2026-06-30)


### Bug Fixes

* **deps:** update dependency mongodb to v7.4.0 ([fc0e408](https://github.com/tf2pickup-org/tf2pickup/commit/fc0e408839ae4d39656f01dcf83d83c59ee20d73))


### Performance Improvements

* **players:** speed up player page LCP and dedupe profile query ([#717](https://github.com/tf2pickup-org/tf2pickup/issues/717)) ([547de4c](https://github.com/tf2pickup-org/tf2pickup/commit/547de4c0a5df445967f2907212bd8089d9315bf6))

# [4.17.0](https://github.com/tf2pickup-org/tf2pickup/compare/4.16.1...4.17.0) (2026-06-29)


### Features

* **logging:** record real client IP and User-Agent on request logs ([#713](https://github.com/tf2pickup-org/tf2pickup/issues/713)) ([03a8369](https://github.com/tf2pickup-org/tf2pickup/commit/03a8369236ce3110595f9b570bc7a3ae48f08729))
* **queue:** mark admins in the online player list ([#714](https://github.com/tf2pickup-org/tf2pickup/issues/714)) ([9c154ac](https://github.com/tf2pickup-org/tf2pickup/commit/9c154ac35ad425f8257722ad4f214a8e15ea2b5b))
* report anonymous instance telemetry ([#702](https://github.com/tf2pickup-org/tf2pickup/issues/702)) ([0e79485](https://github.com/tf2pickup-org/tf2pickup/commit/0e79485341620ef7d4144c538a9453d0cc4571de))


### Performance Improvements

* **queue:** debounce online player list broadcasts ([#715](https://github.com/tf2pickup-org/tf2pickup/issues/715)) ([3d910e8](https://github.com/tf2pickup-org/tf2pickup/commit/3d910e8e0160482cbf92c578f539b256d2322b91))

## [4.16.1](https://github.com/tf2pickup-org/tf2pickup/compare/4.16.0...4.16.1) (2026-06-29)


### Bug Fixes

* **branding:** standardize favicon resolutions across instances ([#710](https://github.com/tf2pickup-org/tf2pickup/issues/710)) ([a22eeef](https://github.com/tf2pickup-org/tf2pickup/commit/a22eeef3dd78bc02ded8f691cd1c82d9e0111f5f))
* **deps:** update dependency country-flag-icons to v1.6.19 ([11ea678](https://github.com/tf2pickup-org/tf2pickup/commit/11ea67888589753b89b513c019ffefe0bc4fc3de))
* **deps:** update dependency es-toolkit to v1.49.0 ([708f096](https://github.com/tf2pickup-org/tf2pickup/commit/708f096bcc74747f33f03a9a8e4387d3d1a524a3))
* **deps:** update dependency fastify-type-provider-zod to v7 ([#709](https://github.com/tf2pickup-org/tf2pickup/issues/709)) ([c82ddcd](https://github.com/tf2pickup-org/tf2pickup/commit/c82ddcd5b3837c0dcb8a7b355bb41b471dc75678))
* **deps:** update dependency motion to v12.41.0 ([fe46943](https://github.com/tf2pickup-org/tf2pickup/commit/fe469433afe5aa95a3c80dc65dcaa4532c0474d6))
* **deps:** update dependency motion to v12.42.0 ([3e2754c](https://github.com/tf2pickup-org/tf2pickup/commit/3e2754c46113a50d547ff922194a147baa52ea7b))
* **deps:** update dependency nanoid to v5.1.16 ([00905f6](https://github.com/tf2pickup-org/tf2pickup/commit/00905f614d7dd2bcf5a3c8189733884864c94521))
* **logging:** right-size noisy warn/error logs and guard match end/restart ([#712](https://github.com/tf2pickup-org/tf2pickup/issues/712)) ([fe7676a](https://github.com/tf2pickup-org/tf2pickup/commit/fe7676ae9d66f4a3d69c28863bab6c547444ff09))

# [4.16.0](https://github.com/tf2pickup-org/tf2pickup/compare/4.15.0...4.16.0) (2026-06-26)


### Features

* link-preview meta tags and generated OG images ([#707](https://github.com/tf2pickup-org/tf2pickup/issues/707)) ([a502c24](https://github.com/tf2pickup-org/tf2pickup/commit/a502c2432ce717f6b75cb608ccb3aaffe3d23827))

# [4.15.0](https://github.com/tf2pickup-org/tf2pickup/compare/4.14.1...4.15.0) (2026-06-26)


### Bug Fixes

* **analytics:** expand umami tracking coverage ([#706](https://github.com/tf2pickup-org/tf2pickup/issues/706)) ([8ecb710](https://github.com/tf2pickup-org/tf2pickup/commit/8ecb710423ec7fa8f5d0d9b3a2c840158bda8230))
* **deps:** update dependency country-flag-icons to v1.6.18 ([4902750](https://github.com/tf2pickup-org/tf2pickup/commit/4902750795a75aed63480136a58e3ec3d405974a))
* **deps:** update dependency es-toolkit to v1.48.1 ([96cc070](https://github.com/tf2pickup-org/tf2pickup/commit/96cc07035e41d8e2380ad3a065d81acdaec0e261))
* **deps:** update dependency nanoid to v5.1.15 ([ed45ac4](https://github.com/tf2pickup-org/tf2pickup/commit/ed45ac4a87922ad9cce35d6fd416ca62233db37f))
* keep game connect info visible to admins when hidden from spectators ([#699](https://github.com/tf2pickup-org/tf2pickup/issues/699)) ([957b08b](https://github.com/tf2pickup-org/tf2pickup/commit/957b08b46b9b95624f9b221d2e491af5f79837e4)), closes [#697](https://github.com/tf2pickup-org/tf2pickup/issues/697) [#698](https://github.com/tf2pickup-org/tf2pickup/issues/698)
* **players:** make steam id confirmation input visible ([#701](https://github.com/tf2pickup-org/tf2pickup/issues/701)) ([aea3483](https://github.com/tf2pickup-org/tf2pickup/commit/aea34839da900e23a2efb1f6e10f1e83b4c9d9f9))
* **queue:** match stream list to Figma design ([#705](https://github.com/tf2pickup-org/tf2pickup/issues/705)) ([bc1e822](https://github.com/tf2pickup-org/tf2pickup/commit/bc1e8225b30c75cc89ff81a01053052479797689))
* tolerate null tags in Twitch streams response ([#700](https://github.com/tf2pickup-org/tf2pickup/issues/700)) ([d7f240c](https://github.com/tf2pickup-org/tf2pickup/commit/d7f240cc3117a948fdc6569f2947607900e30098))


### Features

* **players:** allow super-users to delete player profiles ([#684](https://github.com/tf2pickup-org/tf2pickup/issues/684)) ([4764c32](https://github.com/tf2pickup-org/tf2pickup/commit/4764c325abe35338a954d8d78c859e0adf3023ed))
* **players:** periodically re-sync player avatars from Steam ([#680](https://github.com/tf2pickup-org/tf2pickup/issues/680)) ([07481c8](https://github.com/tf2pickup-org/tf2pickup/commit/07481c819a214aa0c1a933a96410912c73f51695)), closes [#679](https://github.com/tf2pickup-org/tf2pickup/issues/679) [#679](https://github.com/tf2pickup-org/tf2pickup/issues/679) [#679](https://github.com/tf2pickup-org/tf2pickup/issues/679)

## [4.14.1](https://github.com/tf2pickup-org/tf2pickup/compare/4.14.0...4.14.1) (2026-06-23)


### Bug Fixes

* hide game server info from spectators to mitigate DDoS ([#697](https://github.com/tf2pickup-org/tf2pickup/issues/697)) ([c9688ff](https://github.com/tf2pickup-org/tf2pickup/commit/c9688ff27655d8fc7706e5e0743058ce7f624375))
* key rate limiter on real client IP ([#696](https://github.com/tf2pickup-org/tf2pickup/issues/696)) ([b929f97](https://github.com/tf2pickup-org/tf2pickup/commit/b929f9780e1191b298c61a709b9ff5787a2118f2))

# [4.14.0](https://github.com/tf2pickup-org/tf2pickup/compare/4.13.0...4.14.0) (2026-06-23)


### Bug Fixes

* group Cyrillic player names under their own alphabet ([#692](https://github.com/tf2pickup-org/tf2pickup/issues/692)) ([39403da](https://github.com/tf2pickup-org/tf2pickup/commit/39403dac0abc8ea1a44a17ce97e7e0b7d2e866a2))
* stop logging routine queue and match events as errors ([#694](https://github.com/tf2pickup-org/tf2pickup/issues/694)) ([9e26269](https://github.com/tf2pickup-org/tf2pickup/commit/9e2626934de6152c3ab62d04842a97deb3e8950e)), closes [hi#volume](https://github.com/hi/issues/volume)


### Features

* report daily game launch counts to atlas ([#695](https://github.com/tf2pickup-org/tf2pickup/issues/695)) ([d1a3228](https://github.com/tf2pickup-org/tf2pickup/commit/d1a3228be89eb234553ad88edcb127520f85b1ce)), closes [atlas#1](https://github.com/atlas/issues/1) [tf2pickup-org/atlas#1](https://github.com/tf2pickup-org/atlas/issues/1)


### Performance Improvements

* serve player list query from a covering index ([#693](https://github.com/tf2pickup-org/tf2pickup/issues/693)) ([c52e59f](https://github.com/tf2pickup-org/tf2pickup/commit/c52e59f8b6b076cb43094b8dcc96b613a17b1846)), closes [#692](https://github.com/tf2pickup-org/tf2pickup/issues/692)

# [4.13.0](https://github.com/tf2pickup-org/tf2pickup/compare/4.12.3...4.13.0) (2026-06-22)


### Features

* **branding:** add tf2pick-up.ru branding ([#691](https://github.com/tf2pickup-org/tf2pickup/issues/691)) ([a0b1034](https://github.com/tf2pickup-org/tf2pickup/commit/a0b10348403d52ce15f9119f7bb4c02890324419))

## [4.12.3](https://github.com/tf2pickup-org/tf2pickup/compare/4.12.2...4.12.3) (2026-06-22)


### Bug Fixes

* **deps:** update dependency nanoid to v5.1.14 ([0c408ba](https://github.com/tf2pickup-org/tf2pickup/commit/0c408babb5f175e1e65756d91bc2f9d365337517))
* **etf2l:** surface the real cause in scheduled task error logs ([#685](https://github.com/tf2pickup-org/tf2pickup/issues/685)) ([41ca07c](https://github.com/tf2pickup-org/tf2pickup/commit/41ca07cb67d7e6728aa70365e8d5d04d0f6d19e9)), closes [#671](https://github.com/tf2pickup-org/tf2pickup/issues/671)

## [4.12.2](https://github.com/tf2pickup-org/tf2pickup/compare/4.12.1...4.12.2) (2026-06-18)


### Bug Fixes

* await reply.html/send/redirect to prevent double-send errors ([#677](https://github.com/tf2pickup-org/tf2pickup/issues/677)) ([74ca722](https://github.com/tf2pickup-org/tf2pickup/commit/74ca722559f696aae9b83f26f9359d1d1fa620bf))
* compute correct final score on attack/defend payload maps ([#672](https://github.com/tf2pickup-org/tf2pickup/issues/672)) ([76bc4c1](https://github.com/tf2pickup-org/tf2pickup/commit/76bc4c1470aa671ad9c52c7c57a22c2abe83ebda))
* **deps:** update dependency @fastify/otel to v0.19.0 ([3efa2bf](https://github.com/tf2pickup-org/tf2pickup/commit/3efa2bfb54b9ef5492b842e69bf962cf3ddf616f))
* **deps:** update dependency csv-parse to v7 ([#682](https://github.com/tf2pickup-org/tf2pickup/issues/682)) ([a74bc69](https://github.com/tf2pickup-org/tf2pickup/commit/a74bc692ccc61ede56d0a0a33ad5a649c649ee07))
* **deps:** update dependency csv-stringify to v6.8.0 ([4a14679](https://github.com/tf2pickup-org/tf2pickup/commit/4a1467927da438741418739110aaeb431f34a147))
* **logger:** use pino-princess as inline stream in dev ([#683](https://github.com/tf2pickup-org/tf2pickup/issues/683)) ([04f4d92](https://github.com/tf2pickup-org/tf2pickup/commit/04f4d921317e8ebcff4460818b64634a02a28265))
* **players:** fall back to default Steam avatar when avatar is missing ([#679](https://github.com/tf2pickup-org/tf2pickup/issues/679)) ([f51fac8](https://github.com/tf2pickup-org/tf2pickup/commit/f51fac8e9b7dba424217e8ffd257555240b60d1e))

## [4.12.1](https://github.com/tf2pickup-org/tf2pickup/compare/4.12.0...4.12.1) (2026-06-16)


### Bug Fixes

* **deps:** update dependency es-toolkit to v1.47.1 ([788286e](https://github.com/tf2pickup-org/tf2pickup/commit/788286e5f55e8ea6f57ea32efa2fb325b0513d3c))
* **deps:** update dependency form-data to v4.0.6 [security] ([506d76f](https://github.com/tf2pickup-org/tf2pickup/commit/506d76fa3b5ba4cc73b61f69fdaec8d07b83fa97))
* **deps:** update tailwindcss monorepo to v4.3.1 ([20d7bb6](https://github.com/tf2pickup-org/tf2pickup/commit/20d7bb6248cea4531f091aa8ffba8b150aaf4307))

# [4.12.0](https://github.com/tf2pickup-org/tf2pickup/compare/4.11.1...4.12.0) (2026-06-15)


### Bug Fixes

* **deps:** update dependency @fastify/rate-limit to v11 ([#662](https://github.com/tf2pickup-org/tf2pickup/issues/662)) ([83ddc6e](https://github.com/tf2pickup-org/tf2pickup/commit/83ddc6e0bda432eacbba3f12ceedc7038b165f89))
* **deps:** update dependency @fastify/request-context to v7 ([#663](https://github.com/tf2pickup-org/tf2pickup/issues/663)) ([a639568](https://github.com/tf2pickup-org/tf2pickup/commit/a63956807e5ecd4d617613965cd30eefa740fa62))
* **deps:** update dependency cssnano to v8.0.2 ([5c2c3cc](https://github.com/tf2pickup-org/tf2pickup/commit/5c2c3cc442401b666f7ae0cf1e388a342a54be05))
* **deps:** update dependency esbuild to v0.28.1 [security] ([#667](https://github.com/tf2pickup-org/tf2pickup/issues/667)) ([66ad51f](https://github.com/tf2pickup-org/tf2pickup/commit/66ad51f1070d6c597a90b8a64c3a18d6873c6d3f))
* **deps:** update dependency fastify-plugin to v6 ([#664](https://github.com/tf2pickup-org/tf2pickup/issues/664)) ([d8d4680](https://github.com/tf2pickup-org/tf2pickup/commit/d8d4680f3d94a5e699ed8f17cb68b3ddcafc6377))
* **deps:** update dependency mongodb to v7.3.0 ([f5f3f73](https://github.com/tf2pickup-org/tf2pickup/commit/f5f3f73762b0ff928a7e1b6f13edf5f62872ce69))
* **deps:** update dependency sanitize-html to v2.17.5 ([5ddc35c](https://github.com/tf2pickup-org/tf2pickup/commit/5ddc35c1c7b024a7934a74bce4486a0ebaac82fe))
* **deps:** update opentelemetry-js monorepo ([a7aa835](https://github.com/tf2pickup-org/tf2pickup/commit/a7aa835c9de0496887c5deca41db717ced4b87c1))
* **deps:** update opentelemetry-js-contrib monorepo ([#670](https://github.com/tf2pickup-org/tf2pickup/issues/670)) ([c7f045b](https://github.com/tf2pickup-org/tf2pickup/commit/c7f045b632b8cfec0655b33cae9dd0673925b168))
* notify on chat mutes and chat mute revokes ([#668](https://github.com/tf2pickup-org/tf2pickup/issues/668)) ([d33ef35](https://github.com/tf2pickup-org/tf2pickup/commit/d33ef3535ea044a1fc0be11ef05dde5bfa51bfab))
* prevent banned players from taking substitute spots ([#669](https://github.com/tf2pickup-org/tf2pickup/issues/669)) ([0cefef9](https://github.com/tf2pickup-org/tf2pickup/commit/0cefef9cdc2b989b2ede47c22911815384283fbb))


### Features

* anonymous bans ([#666](https://github.com/tf2pickup-org/tf2pickup/issues/666)) ([4ca212c](https://github.com/tf2pickup-org/tf2pickup/commit/4ca212c06f9cc54d66ee5634a27492d192c3683b))

## [4.11.1](https://github.com/tf2pickup-org/tf2pickup/compare/4.11.0...4.11.1) (2026-06-12)


### Bug Fixes

* **atlas:** report live games count in the heartbeat ([#660](https://github.com/tf2pickup-org/tf2pickup/issues/660)) ([a822101](https://github.com/tf2pickup-org/tf2pickup/commit/a822101097214a4c002399c8246762a29196598d))
* **deps:** update dependency @tailwindcss/typography to v0.5.20 ([1667e39](https://github.com/tf2pickup-org/tf2pickup/commit/1667e39bb68c3a7ee7b828b267782ca25b81083a))

# [4.11.0](https://github.com/tf2pickup-org/tf2pickup/compare/4.10.2...4.11.0) (2026-06-10)


### Bug Fixes

* **players:** auto verify eligible players ([#657](https://github.com/tf2pickup-org/tf2pickup/issues/657)) ([c45f3fa](https://github.com/tf2pickup-org/tf2pickup/commit/c45f3fab65308b9a0cb77990b29c9e3d52e27ce2))


### Features

* register instance on the atlas dashboard ([#658](https://github.com/tf2pickup-org/tf2pickup/issues/658)) ([6a338a4](https://github.com/tf2pickup-org/tf2pickup/commit/6a338a41aa22b83f9d633fa9ecaca0152c7621af))
* **serveme-tf:** add preferred gameserver configuration ([#659](https://github.com/tf2pickup-org/tf2pickup/issues/659)) ([5785fe0](https://github.com/tf2pickup-org/tf2pickup/commit/5785fe08bcaf99eacc4c29de49dade22b35499d1))


### Performance Improvements

* **queue:** narrow down join() critical section ([#656](https://github.com/tf2pickup-org/tf2pickup/issues/656)) ([022e462](https://github.com/tf2pickup-org/tf2pickup/commit/022e46294b5a4363f3e43145f6499fd8c6201cbd))

## [4.10.2](https://github.com/tf2pickup-org/tf2pickup/compare/4.10.1...4.10.2) (2026-06-09)


### Performance Improvements

* **players:** per-player mutex and project out history arrays in update() ([#655](https://github.com/tf2pickup-org/tf2pickup/issues/655)) ([da30387](https://github.com/tf2pickup-org/tf2pickup/commit/da303875a129367a69e885e222d9ea3495e83398))

## [4.10.1](https://github.com/tf2pickup-org/tf2pickup/compare/4.10.0...4.10.1) (2026-06-08)


### Bug Fixes

* **players:** fix admin toolbox layout for 9v9 config ([#654](https://github.com/tf2pickup-org/tf2pickup/issues/654)) ([48f6f65](https://github.com/tf2pickup-org/tf2pickup/commit/48f6f65f21deda00d1e957a92d1062f4466d37b0))

# [4.10.0](https://github.com/tf2pickup-org/tf2pickup/compare/4.9.2...4.10.0) (2026-06-08)


### Features

* add admin activity log ([#650](https://github.com/tf2pickup-org/tf2pickup/issues/650)) ([fb0dea7](https://github.com/tf2pickup-org/tf2pickup/commit/fb0dea72bc75dd991db401ae10d46f435c1f2c03))

## [4.9.2](https://github.com/tf2pickup-org/tf2pickup/compare/4.9.1...4.9.2) (2026-06-08)


### Bug Fixes

* **deps:** update dependency marked to v18.0.5 ([a24a263](https://github.com/tf2pickup-org/tf2pickup/commit/a24a263c99930e5c03ea398f7a99c5279fcbead3))

## [4.9.1](https://github.com/tf2pickup-org/tf2pickup/compare/4.9.0...4.9.1) (2026-06-06)


### Bug Fixes

* add registration issue log context ([#652](https://github.com/tf2pickup-org/tf2pickup/issues/652)) ([a6b5064](https://github.com/tf2pickup-org/tf2pickup/commit/a6b5064eb2b0978c7a8d6bc49b4a885e330ffcd9))
* **deps:** update dependency type-fest to v5.7.0 ([d69669b](https://github.com/tf2pickup-org/tf2pickup/commit/d69669bcd68be09b8e03e3c599e64bddfcd809b6))

# [4.9.0](https://github.com/tf2pickup-org/tf2pickup/compare/4.8.2...4.9.0) (2026-06-03)


### Bug Fixes

* show informative page when Steam profile is private ([#648](https://github.com/tf2pickup-org/tf2pickup/issues/648)) ([358132d](https://github.com/tf2pickup-org/tf2pickup/commit/358132daed378956995534073336bd15c82604e1))


### Features

* add branding for hl.tf2pickup.eu ([#649](https://github.com/tf2pickup-org/tf2pickup/issues/649)) ([f4bad2a](https://github.com/tf2pickup-org/tf2pickup/commit/f4bad2a587e82a2581c36764c64f752f3f400427))

## [4.8.2](https://github.com/tf2pickup-org/tf2pickup/compare/4.8.1...4.8.2) (2026-06-02)


### Bug Fixes

* address dependabot alerts ([#644](https://github.com/tf2pickup-org/tf2pickup/issues/644)) ([4cb2d28](https://github.com/tf2pickup-org/tf2pickup/commit/4cb2d287a7fcf15fd7f0241f2100a4bc9188e88c))
* **deps:** update dependency date-fns to v4.4.0 ([fba1b4e](https://github.com/tf2pickup-org/tf2pickup/commit/fba1b4eb9ea95c2d44fd1710d2f69790b6566c85))
* **players:** move player verified checkbox into admin toolbox header ([#641](https://github.com/tf2pickup-org/tf2pickup/issues/641)) ([92a4f46](https://github.com/tf2pickup-org/tf2pickup/commit/92a4f46c0cd18ce58f2f1bf42b6a53fb5c384caa))

## [4.8.1](https://github.com/tf2pickup-org/tf2pickup/compare/4.8.0...4.8.1) (2026-06-01)


### Bug Fixes

* **deps:** update dependency es-toolkit to v1.47.0 ([8fd8393](https://github.com/tf2pickup-org/tf2pickup/commit/8fd83939083c0648c57c374f8109608144d9010d))
* fix headers sent after reply warning ([#635](https://github.com/tf2pickup-org/tf2pickup/issues/635)) ([e55f9f2](https://github.com/tf2pickup-org/tf2pickup/commit/e55f9f2590abab4b1739a3da87165da758484d00))

# [4.8.0](https://github.com/tf2pickup-org/tf2pickup/compare/4.7.15...4.8.0) (2026-05-28)


### Bug Fixes

* **deps:** update dependency openid to v2.0.16 ([6e8ae83](https://github.com/tf2pickup-org/tf2pickup/commit/6e8ae83b14491b00c26a677f951ca1d035d0b40a))


### Features

* **admin:** add experimental skill suggestions to admin toolbox ([#589](https://github.com/tf2pickup-org/tf2pickup/issues/589)) ([922805e](https://github.com/tf2pickup-org/tf2pickup/commit/922805e8ba4092895d82a107db3693f647d6b0f2))
* **players:** overlay skill history on ELO chart ([#592](https://github.com/tf2pickup-org/tf2pickup/issues/592)) ([de3d44b](https://github.com/tf2pickup-org/tf2pickup/commit/de3d44b24556bcc789f090521ba35191eec6c93a))

## [4.7.15](https://github.com/tf2pickup-org/tf2pickup/compare/4.7.14...4.7.15) (2026-05-27)


### Bug Fixes

* **deps:** update dependency date-fns to v4.3.0 ([5186f2c](https://github.com/tf2pickup-org/tf2pickup/commit/5186f2c56ef66401c0ea4e2482cdb230dd037e7f))
* **deps:** update dependency ws to v8.21.0 ([42fbf69](https://github.com/tf2pickup-org/tf2pickup/commit/42fbf69718e709a9ab75f4e3584d706656df2ac7))
* pre-load sounds via data-sound-src, play via data-sound-play ([#634](https://github.com/tf2pickup-org/tf2pickup/issues/634)) ([59fb72f](https://github.com/tf2pickup-org/tf2pickup/commit/59fb72f36ccfb7ed304c820714bd91855e166bd6))

## [4.7.14](https://github.com/tf2pickup-org/tf2pickup/compare/4.7.13...4.7.14) (2026-05-25)


### Bug Fixes

* **deps:** update dependency marked to v18.0.4 ([#622](https://github.com/tf2pickup-org/tf2pickup/issues/622)) ([0126db6](https://github.com/tf2pickup-org/tf2pickup/commit/0126db66eaf0d8e19bd987ac4b9badbfa393b98a))
* **deps:** update dependency motion to v12.40.0 ([08a5aaf](https://github.com/tf2pickup-org/tf2pickup/commit/08a5aaf8d327f5c47d8debd3e02110f7664e4753))
* **deps:** update dependency postcss to v8.5.15 ([5772529](https://github.com/tf2pickup-org/tf2pickup/commit/57725292bbbd81e57fa5a95afdfb83e9e7a29923))
* retry mumble client on socket errors ([#600](https://github.com/tf2pickup-org/tf2pickup/issues/600)) ([effd4f0](https://github.com/tf2pickup-org/tf2pickup/commit/effd4f07dfa554bab19d4e2cea5034867681deb2))

## [4.7.13](https://github.com/tf2pickup-org/tf2pickup/compare/4.7.12...4.7.13) (2026-05-22)


### Bug Fixes

* add migration to fix players with missing avatar fields ([#630](https://github.com/tf2pickup-org/tf2pickup/issues/630)) ([cae01ab](https://github.com/tf2pickup-org/tf2pickup/commit/cae01abde5e26de4e98cbc9da37f4c899c2dd357))
* batch actor lookup in sync-clients ([#606](https://github.com/tf2pickup-org/tf2pickup/issues/606)) ([3e713b2](https://github.com/tf2pickup-org/tf2pickup/commit/3e713b2cb25a71d9ce7209019e9519a80d89ea42))
* **deps:** update dependency date-fns to v4.2.1 ([#615](https://github.com/tf2pickup-org/tf2pickup/issues/615)) ([64c9e66](https://github.com/tf2pickup-org/tf2pickup/commit/64c9e66cfd4ef0baa34ca22829d9edd6616f598d))
* **deps:** update dependency motion to v12.39.0 ([#616](https://github.com/tf2pickup-org/tf2pickup/issues/616)) ([1e1012f](https://github.com/tf2pickup-org/tf2pickup/commit/1e1012f041e7a27f69d1920f3b7d080070f75f05))
* retry server configuration up to 3 times on error ([#628](https://github.com/tf2pickup-org/tf2pickup/issues/628)) ([053afed](https://github.com/tf2pickup-org/tf2pickup/commit/053afed1f9743af93462e2a66f5cb75ec0332ea4))

## [4.7.12](https://github.com/tf2pickup-org/tf2pickup/compare/4.7.11...4.7.12) (2026-05-20)


### Bug Fixes

* get rid of reply was already sent error ([#625](https://github.com/tf2pickup-org/tf2pickup/issues/625)) ([6a32284](https://github.com/tf2pickup-org/tf2pickup/commit/6a322843de723e8dec6c42f3329d75da62aa2d9d))
* play ready-up sound in background tabs ([#627](https://github.com/tf2pickup-org/tf2pickup/issues/627)) ([c0d3332](https://github.com/tf2pickup-org/tf2pickup/commit/c0d333221dd4dd259d9e8496d66fc1202ca30026)), closes [#623](https://github.com/tf2pickup-org/tf2pickup/issues/623)

## [4.7.11](https://github.com/tf2pickup-org/tf2pickup/compare/4.7.10...4.7.11) (2026-05-19)


### Bug Fixes

* cleanupFriendships() performance improvements ([#620](https://github.com/tf2pickup-org/tf2pickup/issues/620)) ([f315175](https://github.com/tf2pickup-org/tf2pickup/commit/f315175bb25d4f562c17a84c2d1c2c66112eedcf))
* exclude tsx@4.22.2 from minimumReleaseAge policy ([#624](https://github.com/tf2pickup-org/tf2pickup/issues/624)) ([7d822f0](https://github.com/tf2pickup-org/tf2pickup/commit/7d822f0467cf6d628f3c952fdc2953348aba61f4))
* play mention notification sound in background tabs ([#623](https://github.com/tf2pickup-org/tf2pickup/issues/623)) ([14537d1](https://github.com/tf2pickup-org/tf2pickup/commit/14537d140cb7b3a6bd0f5227457c0a468bddb260))
* speed up player action logs with fast counts and indexes ([#601](https://github.com/tf2pickup-org/tf2pickup/issues/601)) ([7e83943](https://github.com/tf2pickup-org/tf2pickup/commit/7e83943a8327e662d932f36054b035e89631a082))

## [4.7.10](https://github.com/tf2pickup-org/tf2pickup/compare/4.7.9...4.7.10) (2026-05-19)


### Bug Fixes

* add missing OTEL log attributes ([#619](https://github.com/tf2pickup-org/tf2pickup/issues/619)) ([6491eaa](https://github.com/tf2pickup-org/tf2pickup/commit/6491eaab8070890e26cd1b31e3792e9bae2f44e1))

## [4.7.9](https://github.com/tf2pickup-org/tf2pickup/compare/4.7.8...4.7.9) (2026-05-18)


### Bug Fixes

* bridge pino logs to OTLP via multistream ([#613](https://github.com/tf2pickup-org/tf2pickup/issues/613)) ([b1b7920](https://github.com/tf2pickup-org/tf2pickup/commit/b1b7920c208ae88957955ff46a1448710e58f607))

## [4.7.8](https://github.com/tf2pickup-org/tf2pickup/compare/4.7.7...4.7.8) (2026-05-18)


### Bug Fixes

* export logs via OTLP ([#611](https://github.com/tf2pickup-org/tf2pickup/issues/611)) ([8b8be0f](https://github.com/tf2pickup-org/tf2pickup/commit/8b8be0f8f890c08097068e3770d6e57d17220662))

## [4.7.7](https://github.com/tf2pickup-org/tf2pickup/compare/4.7.6...4.7.7) (2026-05-16)


### Bug Fixes

* add OTEL metrics for queue hot path latency ([#609](https://github.com/tf2pickup-org/tf2pickup/issues/609)) ([92c6fe3](https://github.com/tf2pickup-org/tf2pickup/commit/92c6fe3804a8650bde18bb01b6127867ee7ed72d))
* **deps:** update dependency sanitize-html to v2.17.4 ([#603](https://github.com/tf2pickup-org/tf2pickup/issues/603)) ([9294ffd](https://github.com/tf2pickup-org/tf2pickup/commit/9294ffd6f0672143d5e378beca6a9f23c65cc878))
* **deps:** update opentelemetry-js monorepo to v0.218.0 ([a27e8e7](https://github.com/tf2pickup-org/tf2pickup/commit/a27e8e796d6bddd9eff5c296bb62d7dec1fb69c7))
* **deps:** update opentelemetry-js-contrib monorepo ([4c01eb2](https://github.com/tf2pickup-org/tf2pickup/commit/4c01eb2ad613932724e58a4f21891716cc1d482e))


### Performance Improvements

* trim Satoshi fonts to variable WOFF2 faces ([#607](https://github.com/tf2pickup-org/tf2pickup/issues/607)) ([a84cd38](https://github.com/tf2pickup-org/tf2pickup/commit/a84cd38de9d1278efda3327d0f93b8059cb5db4b))

## [4.7.6](https://github.com/tf2pickup-org/tf2pickup/compare/4.7.5...4.7.6) (2026-05-13)


### Bug Fixes

* **deps:** update dependency @opentelemetry/semantic-conventions to v1.41.1 ([fd8b9b7](https://github.com/tf2pickup-org/tf2pickup/commit/fd8b9b7e2aed8c11fd045dc36cefedbc417f37e5))
* **deps:** update dependency ws to v8.20.1 ([ca63299](https://github.com/tf2pickup-org/tf2pickup/commit/ca6329992d317408d2becae16d52e14166d40b7f))
* **deps:** update linkifyjs monorepo to v4.3.3 ([a17363e](https://github.com/tf2pickup-org/tf2pickup/commit/a17363ec37f5abdd868edc8748b8dbb7953d9ec6))
* remove hyperscript dependency and replace usages ([#596](https://github.com/tf2pickup-org/tf2pickup/issues/596)) ([dd4fb3c](https://github.com/tf2pickup-org/tf2pickup/commit/dd4fb3c782c58c458eb9e1a5c163347b39361783))

## [4.7.5](https://github.com/tf2pickup-org/tf2pickup/compare/4.7.4...4.7.5) (2026-05-11)


### Bug Fixes

* **deps:** update dependency cssnano to v8 ([#593](https://github.com/tf2pickup-org/tf2pickup/issues/593)) ([a2f77f3](https://github.com/tf2pickup-org/tf2pickup/commit/a2f77f37134b2768c102442abfc47dcec3b102b7))
* **deps:** update dependency cssnano to v8.0.1 ([9fd0dbf](https://github.com/tf2pickup-org/tf2pickup/commit/9fd0dbfd89c1c82c22ac1c7aae2e90c4f63dd8ff))
* **deps:** update opentelemetry-js monorepo to v0.217.0 ([8cfdcc1](https://github.com/tf2pickup-org/tf2pickup/commit/8cfdcc1d3fe14e4d8c7d2ee64f2943186f790920))
* **deps:** update opentelemetry-js-contrib monorepo ([c50f7d4](https://github.com/tf2pickup-org/tf2pickup/commit/c50f7d4333bced9f2b8eaf6502dd3cdfd1101413))
* **deps:** update tailwindcss monorepo to v4.3.0 ([133cb9f](https://github.com/tf2pickup-org/tf2pickup/commit/133cb9fff723dfc4eac6c59d11af0a1d19a28027))

## [4.7.4](https://github.com/tf2pickup-org/tf2pickup/compare/4.7.3...4.7.4) (2026-05-06)


### Bug Fixes

* **deps:** update dependency cssnano to v7.1.9 ([92d855f](https://github.com/tf2pickup-org/tf2pickup/commit/92d855fc79227f650753fe1fad44b8c5af11e162))
* **deps:** update dependency postcss to v8.5.14 ([ee4549a](https://github.com/tf2pickup-org/tf2pickup/commit/ee4549a8f81a3456d04dc1d12b10842c5ae1f57e))
* **deps:** update dependency zod to v4.4.3 ([1e20d0f](https://github.com/tf2pickup-org/tf2pickup/commit/1e20d0ffeff132ece957467fb1a6f38d147c4166))
* **players:** show skill history per class, not per latest entry ([#590](https://github.com/tf2pickup-org/tf2pickup/issues/590)) ([4f46d54](https://github.com/tf2pickup-org/tf2pickup/commit/4f46d54b4409187a4eaa98bbbbff8fbdc4888e30))
* replace BEM-style CSS notation with attribute-driven variants ([#591](https://github.com/tf2pickup-org/tf2pickup/issues/591)) ([f685f93](https://github.com/tf2pickup-org/tf2pickup/commit/f685f936e0fba9760ae4551e1f76bed187b83972))

## [4.7.3](https://github.com/tf2pickup-org/tf2pickup/compare/4.7.2...4.7.3) (2026-05-04)


### Bug Fixes

* **countdown:** use server-rendered relative duration to avoid client clock skew ([#588](https://github.com/tf2pickup-org/tf2pickup/issues/588)) ([96b26bc](https://github.com/tf2pickup-org/tf2pickup/commit/96b26bc8c38f1e148e7404cb715a38e8b5dda064)), closes [#577](https://github.com/tf2pickup-org/tf2pickup/issues/577)

## [4.7.2](https://github.com/tf2pickup-org/tf2pickup/compare/4.7.1...4.7.2) (2026-05-04)


### Bug Fixes

* **deps:** update dependency country-flag-icons to v1.6.17 ([0c3a0a3](https://github.com/tf2pickup-org/tf2pickup/commit/0c3a0a3c7731a2e2358bd07a4091d47b8877526f))
* **deps:** update dependency cssnano to v7.1.8 ([95d5c53](https://github.com/tf2pickup-org/tf2pickup/commit/95d5c53860bcee6342ccdc3910ee95896a28d878))
* **deps:** update dependency discord.js to v14.26.4 ([d1d00df](https://github.com/tf2pickup-org/tf2pickup/commit/d1d00df84827bd77a3c8a11701ae26210997f768))
* **deps:** update dependency marked to v18.0.3 ([6c66533](https://github.com/tf2pickup-org/tf2pickup/commit/6c6653305f6c34ead6fb32418a3a63d8ce77a7f3))
* **deps:** update dependency nanoid to v5.1.11 ([8270431](https://github.com/tf2pickup-org/tf2pickup/commit/8270431cb12f9fc3a68bcf33fef0b97e0aa686bf))
* **deps:** update dependency postcss to v8.5.13 ([9882402](https://github.com/tf2pickup-org/tf2pickup/commit/988240290340dfeceaba1e4951b13520d4878ac4))
* **deps:** update dependency umzug to v3.8.3 ([3c677d4](https://github.com/tf2pickup-org/tf2pickup/commit/3c677d41d6458ad30b0f9e2a0a245c6d3a79f2cd))
* **deps:** update dependency zod to v4.4.2 ([b554e59](https://github.com/tf2pickup-org/tf2pickup/commit/b554e59711fb6fcc415ba05e152bfefda39133e6))
* **lint:** remove unnecessary type assertions flagged by typescript-eslint v8.59 ([#587](https://github.com/tf2pickup-org/tf2pickup/issues/587)) ([9ea3f40](https://github.com/tf2pickup-org/tf2pickup/commit/9ea3f40a01494d04dca27090881af6a90dac4651))

## [4.7.1](https://github.com/tf2pickup-org/tf2pickup/compare/4.7.0...4.7.1) (2026-04-30)


### Bug Fixes

* **deps:** update dependency es-toolkit to v1.46.1 ([d20b9df](https://github.com/tf2pickup-org/tf2pickup/commit/d20b9df81084c53025296345694257b2427f20fd))
* **deps:** update dependency zod to v4.4.1 ([056d8f1](https://github.com/tf2pickup-org/tf2pickup/commit/056d8f19f8fcf4bce2e403f1e788f153d6900b12))
* **deps:** update opentelemetry-js monorepo ([f05cc63](https://github.com/tf2pickup-org/tf2pickup/commit/f05cc6393a1b6963e32f388fa9ecf64b918f4d17))
* **deps:** update opentelemetry-js-contrib monorepo ([f3090d3](https://github.com/tf2pickup-org/tf2pickup/commit/f3090d37d67610880bb5c33558ebd86a554632af))
* redesign admin toolbox on player profile page ([#582](https://github.com/tf2pickup-org/tf2pickup/issues/582)) ([bd3d1fd](https://github.com/tf2pickup-org/tf2pickup/commit/bd3d1fd91a2aa61c8bbc2ed5f8ab04f69ad40725))

# [4.7.0](https://github.com/tf2pickup-org/tf2pickup/compare/4.6.1...4.7.0) (2026-04-29)


### Features

* **players:** add ELO history chart to player edit page ([#586](https://github.com/tf2pickup-org/tf2pickup/issues/586)) ([5cb6804](https://github.com/tf2pickup-org/tf2pickup/commit/5cb680456002bebcb5753efdd2f16457ba87cd3e))

## [4.6.1](https://github.com/tf2pickup-org/tf2pickup/compare/4.6.0...4.6.1) (2026-04-27)


### Bug Fixes

* **deps:** update dependency @fastify/static to v9.1.2 ([a336f4c](https://github.com/tf2pickup-org/tf2pickup/commit/a336f4cba78dd32a04c618c325e4877e35a1ce5c))
* **deps:** update dependency @fastify/static to v9.1.3 ([#585](https://github.com/tf2pickup-org/tf2pickup/issues/585)) ([7b66e90](https://github.com/tf2pickup-org/tf2pickup/commit/7b66e90d6a23ed0a99729a81bbf82dd5aefaf190))
* **deps:** update dependency cssnano to v7.1.7 ([d41ff49](https://github.com/tf2pickup-org/tf2pickup/commit/d41ff49f7c2705e0c02dd76098312a9d47a1d71f))
* **deps:** update dependency es-toolkit to v1.46.0 ([1aa7c1c](https://github.com/tf2pickup-org/tf2pickup/commit/1aa7c1ce27e59b25f06308799d293e16171638a9))
* **deps:** update dependency htmx.org to v2.0.10 ([#583](https://github.com/tf2pickup-org/tf2pickup/issues/583)) ([5f5a3e2](https://github.com/tf2pickup-org/tf2pickup/commit/5f5a3e2315b324d9ea8c4e02037812060c9166f2))
* **deps:** update dependency mongodb to v7.2.0 ([ed54a86](https://github.com/tf2pickup-org/tf2pickup/commit/ed54a86926d0e9bc2402e83475db1feca58a072e))
* **deps:** update dependency postcss to v8.5.12 ([69db732](https://github.com/tf2pickup-org/tf2pickup/commit/69db732d07f2898917a008fc12a5c458b88c4fb1))
* **deps:** update tailwindcss monorepo to v4.2.3 ([202cc1e](https://github.com/tf2pickup-org/tf2pickup/commit/202cc1ecd34647e051f4ab404a5250c050439431))
* **deps:** update tailwindcss monorepo to v4.2.4 ([af04d0a](https://github.com/tf2pickup-org/tf2pickup/commit/af04d0aa3018619a5917b74e3c9ae111f9768963))

# [4.6.0](https://github.com/tf2pickup-org/tf2pickup/compare/4.5.5...4.6.0) (2026-04-19)


### Bug Fixes

* **deps:** update dependency marked to v18.0.2 ([da41ae8](https://github.com/tf2pickup-org/tf2pickup/commit/da41ae805b50e8204afc7238d6906dd0fe67b14e))
* remove avatar view-transition animation ([#581](https://github.com/tf2pickup-org/tf2pickup/issues/581)) ([44bc83e](https://github.com/tf2pickup-org/tf2pickup/commit/44bc83e19074ac12d8bcf3f6d1f2a71f1f4e4235))


### Features

* add per-class ELO rating system ([#579](https://github.com/tf2pickup-org/tf2pickup/issues/579)) ([d34886e](https://github.com/tf2pickup-org/tf2pickup/commit/d34886e122715ada33fad2f3053a2b95425985df))

## [4.5.5](https://github.com/tf2pickup-org/tf2pickup/compare/4.5.4...4.5.5) (2026-04-18)


### Bug Fixes

* **deps:** update dependency @fastify/multipart to v10 ([#572](https://github.com/tf2pickup-org/tf2pickup/issues/572)) ([ba58c84](https://github.com/tf2pickup-org/tf2pickup/commit/ba58c84623f537ea861b147a9608f44e26be030a))
* **deps:** update dependency @fastify/static to v9.1.1 ([5a95bab](https://github.com/tf2pickup-org/tf2pickup/commit/5a95bab76be2d042e0cda93b3d8ecb8171c24e87))
* **deps:** update dependency cssnano to v7.1.5 ([c5d5c14](https://github.com/tf2pickup-org/tf2pickup/commit/c5d5c141fe0322dfa361e86bef8afb6bf5cf43d2))
* **deps:** update dependency discord.js to v14.26.3 ([ce73624](https://github.com/tf2pickup-org/tf2pickup/commit/ce73624103891c5703eefc62d9e6ebffa42155e6))
* **deps:** update dependency fastify to v5.8.5 ([#575](https://github.com/tf2pickup-org/tf2pickup/issues/575)) ([eac8f92](https://github.com/tf2pickup-org/tf2pickup/commit/eac8f92fb0542b3bae549b2fc202b827226c3506))
* **deps:** update dependency hyperscript.org to v0.9.91 ([#574](https://github.com/tf2pickup-org/tf2pickup/issues/574)) ([6ddc8d7](https://github.com/tf2pickup-org/tf2pickup/commit/6ddc8d739506f78c06f90cf39549eb3ded383c96))
* **deps:** update dependency marked to v18 ([#571](https://github.com/tf2pickup-org/tf2pickup/issues/571)) ([362925a](https://github.com/tf2pickup-org/tf2pickup/commit/362925ab80de4a992a9712a8ef4646f27ddac42b))
* **deps:** update dependency marked to v18.0.1 ([060b6e6](https://github.com/tf2pickup-org/tf2pickup/commit/060b6e6b71949131124d64f624d55bc2ae2b229c))
* **deps:** update dependency nanoid to v5.1.9 ([5a891ff](https://github.com/tf2pickup-org/tf2pickup/commit/5a891ff47e422622774324dd772203616d22f2c2))
* **deps:** update dependency postcss to v8.5.10 ([d3d3a9e](https://github.com/tf2pickup-org/tf2pickup/commit/d3d3a9ebc8eb8a1a211e1f98c60f83b8d0654a91))
* **deps:** update dependency sanitize-html to v2.17.3 [security] ([185948e](https://github.com/tf2pickup-org/tf2pickup/commit/185948e7f0cfef4e3a7a8fdea365faac6349732e))
* **deps:** update dependency type-fest to v5.6.0 ([16dea7d](https://github.com/tf2pickup-org/tf2pickup/commit/16dea7d5cb86b1f0581d0ea1c3ee56b2b8866e1e))
* **deps:** update opentelemetry-js monorepo ([d26c948](https://github.com/tf2pickup-org/tf2pickup/commit/d26c948b9abc2e0e4c7f5dae7a0eb4fdbb68bbfe))
* **deps:** update opentelemetry-js-contrib monorepo ([535d89f](https://github.com/tf2pickup-org/tf2pickup/commit/535d89f6a2806326b8fd8bbe660839f8c1bec55a))
* use absolute deadline timestamp to prevent flicker on htmx swap ([#577](https://github.com/tf2pickup-org/tf2pickup/issues/577)) ([d810c63](https://github.com/tf2pickup-org/tf2pickup/commit/d810c63f074660e78ff3aeb88cb96b8fc29faed8))

## [4.5.4](https://github.com/tf2pickup-org/tf2pickup/compare/4.5.3...4.5.4) (2026-04-13)


### Bug Fixes

* **deps:** update dependency @fastify/otel to v0.18.1 ([a8491ce](https://github.com/tf2pickup-org/tf2pickup/commit/a8491ce14c3f34860fcef74b52991330691ca90e))
* **deps:** update dependency @fastify/static to v9.1.0 ([3bcbfaf](https://github.com/tf2pickup-org/tf2pickup/commit/3bcbfafe638678f6e673f5c25849093a0e65d02f))
* **deps:** update dependency country-flag-icons to v1.6.16 ([a5981ed](https://github.com/tf2pickup-org/tf2pickup/commit/a5981ed9a2751e4687531f128b2f11193ff20acd))
* **deps:** update dependency dotenv to v17.4.2 ([45acefd](https://github.com/tf2pickup-org/tf2pickup/commit/45acefd9a4dd5658c2bea774f2e0286901363acb))
* **deps:** update dependency postcss to v8.5.9 ([#573](https://github.com/tf2pickup-org/tf2pickup/issues/573)) ([3e2d98a](https://github.com/tf2pickup-org/tf2pickup/commit/3e2d98affe32b111f9bc9cf5cc11c52bd916487f))

## [4.5.3](https://github.com/tf2pickup-org/tf2pickup/compare/4.5.2...4.5.3) (2026-04-06)


### Bug Fixes

* **deps:** update dependency cssnano to v7.1.4 ([1d1de5f](https://github.com/tf2pickup-org/tf2pickup/commit/1d1de5fa560ba8d0a5edab8e3f8f39c35a784ade))
* **deps:** update dependency discord.js to v14.26.0 ([80ba96f](https://github.com/tf2pickup-org/tf2pickup/commit/80ba96f405853c89ff35c09ad008756a5a045181))
* **deps:** update dependency discord.js to v14.26.2 ([12770da](https://github.com/tf2pickup-org/tf2pickup/commit/12770da98c7f6dc5e76139a237d6d5ac90192ecb))
* **deps:** update dependency dotenv to v17.4.0 ([2b60d84](https://github.com/tf2pickup-org/tf2pickup/commit/2b60d8438c91573e735da7c6bb7f7049235e2e0d))
* **deps:** update dependency dotenv to v17.4.1 ([9e98d1b](https://github.com/tf2pickup-org/tf2pickup/commit/9e98d1bdbe434763cf834e7804a1c7ca4ac83567))
* **deps:** update dependency esbuild to v0.27.5 ([ab80967](https://github.com/tf2pickup-org/tf2pickup/commit/ab80967b61235bf2469963e375ca6efb7e1540f8))
* **deps:** update dependency esbuild to v0.28.0 ([fa6c586](https://github.com/tf2pickup-org/tf2pickup/commit/fa6c586c26e06ff56879b89777dbd987369d4296))
* **deps:** update dependency marked to v17.0.6 ([41c8701](https://github.com/tf2pickup-org/tf2pickup/commit/41c870125ee6bbb2b2b520f1a974c514112b99c7))

## [4.5.2](https://github.com/tf2pickup-org/tf2pickup/compare/4.5.1...4.5.2) (2026-03-29)


### Bug Fixes

* apply queue join cooldown to self-substituting players ([#567](https://github.com/tf2pickup-org/tf2pickup/issues/567)) ([1d302bb](https://github.com/tf2pickup-org/tf2pickup/commit/1d302bb6646febfbbdcd2fa96ad075ebaf079f25))
* **queue:** prevent FUOC in sidebar tabs ([#568](https://github.com/tf2pickup-org/tf2pickup/issues/568)) ([4e0759b](https://github.com/tf2pickup-org/tf2pickup/commit/4e0759b027461ee86f1fa0d0cdd1f8a1db0d1bc0))

## [4.5.1](https://github.com/tf2pickup-org/tf2pickup/compare/4.5.0...4.5.1) (2026-03-27)


### Bug Fixes

* **ci:** skip deploy for pull request builds ([ec07b16](https://github.com/tf2pickup-org/tf2pickup/commit/ec07b16de28b5bbc8bccaae1b7051bb11cea5351))
* extend configure timeout for quickserver servers ([#566](https://github.com/tf2pickup-org/tf2pickup/issues/566)) ([ae9109a](https://github.com/tf2pickup-org/tf2pickup/commit/ae9109adc9238dd7f7dc14bf87ed4ad01a155e2e))

# [4.5.0](https://github.com/tf2pickup-org/tf2pickup/compare/4.4.3...4.5.0) (2026-03-27)


### Bug Fixes

* **deps:** update dependency @fastify/otel to v0.18.0 ([086bfbf](https://github.com/tf2pickup-org/tf2pickup/commit/086bfbf259a25128f9970fe00b95efe0a7f4a3e0))
* **deps:** update dependency fastify to v5.8.4 ([d7e661e](https://github.com/tf2pickup-org/tf2pickup/commit/d7e661e37d0ee5024e1a0371e020808d6e193af4))
* **deps:** update dependency mongodb to v7.1.1 ([6391130](https://github.com/tf2pickup-org/tf2pickup/commit/63911305c53f89dcbd4c44cbd62ed3f91ccaabb2))
* **deps:** update dependency type-fest to v5.5.0 ([#558](https://github.com/tf2pickup-org/tf2pickup/issues/558)) ([7c784d7](https://github.com/tf2pickup-org/tf2pickup/commit/7c784d76fb3386b8fe852768a8e4677aab276074))
* **deps:** update opentelemetry-js monorepo ([ec2d5ad](https://github.com/tf2pickup-org/tf2pickup/commit/ec2d5ade37a4bbf973da41cbff8fcd9c2e1d599a))
* **deps:** update opentelemetry-js-contrib monorepo ([8d5085e](https://github.com/tf2pickup-org/tf2pickup/commit/8d5085eac32792d11d9f2d0a176555a5d8c63197))


### Features

* **statistics:** add all time option to game launches per day chart ([#565](https://github.com/tf2pickup-org/tf2pickup/issues/565)) ([f38bc64](https://github.com/tf2pickup-org/tf2pickup/commit/f38bc646aa0783edc14ceedac2c434bc48c671b6))

## [4.4.3](https://github.com/tf2pickup-org/tf2pickup/compare/4.4.2...4.4.3) (2026-03-23)


### Bug Fixes

* **deps:** update dependency csv-parse to v6.2.1 ([3e9d17f](https://github.com/tf2pickup-org/tf2pickup/commit/3e9d17f921e031dafcc135fcacc04bcf3f4d6901))
* **deps:** update dependency marked to v17.0.5 ([204f62d](https://github.com/tf2pickup-org/tf2pickup/commit/204f62d5fd0912bf149678be1466c7c4241f7e3e))
* **deps:** update dependency ws to v8.20.0 ([75410dd](https://github.com/tf2pickup-org/tf2pickup/commit/75410ddc5f7c47554023d550a4b7268201ad0e65))

## [4.4.2](https://github.com/tf2pickup-org/tf2pickup/compare/4.4.1...4.4.2) (2026-03-20)


### Bug Fixes

* add missing return before reply in route handlers ([#559](https://github.com/tf2pickup-org/tf2pickup/issues/559)) ([a7684e8](https://github.com/tf2pickup-org/tf2pickup/commit/a7684e8bdfa420400822ca93e6e9f81ed3647eac))
* **ci:** use github.token instead of RELEASE_TOKEN for workflow dispatch ([1274d06](https://github.com/tf2pickup-org/tf2pickup/commit/1274d06b90f80164e8a86756ff9b541424b992ce))
* **quickserver:** wait for STV to end before reusing server ([#561](https://github.com/tf2pickup-org/tf2pickup/issues/561)) ([5ed86d3](https://github.com/tf2pickup-org/tf2pickup/commit/5ed86d3b804e91deeebc43cd374c584eafbc6b17))
* **styles:** fix range input slider rendering across browsers ([#563](https://github.com/tf2pickup-org/tf2pickup/issues/563)) ([4eafd80](https://github.com/tf2pickup-org/tf2pickup/commit/4eafd80cc4acf8145515d300321f818349bbdd25))
* **twitch-tv:** exclude banned players' streams from queue page ([#562](https://github.com/tf2pickup-org/tf2pickup/issues/562)) ([3a036c2](https://github.com/tf2pickup-org/tf2pickup/commit/3a036c23c9071cab47e6eef7c001135a9b66afe9))


### Performance Improvements

* optimize QueueSlot to batch DB queries ([#551](https://github.com/tf2pickup-org/tf2pickup/issues/551)) ([5d32c8a](https://github.com/tf2pickup-org/tf2pickup/commit/5d32c8a123cdea9c64cee6a0f6527922b26028c2))

## [4.4.1](https://github.com/tf2pickup-org/tf2pickup/compare/4.4.0...4.4.1) (2026-03-20)


### Bug Fixes

* **deps:** update dependency @fastify/otel to v0.17.1 ([9b6eb1a](https://github.com/tf2pickup-org/tf2pickup/commit/9b6eb1ac59c38891c33c81f912740cf10c436578))
* **deps:** update dependency @tf2pickup-org/mumble-client to v0.13.0 ([950243f](https://github.com/tf2pickup-org/tf2pickup/commit/950243f5853fe9be944f72a8af81792a190402ff))
* **deps:** update dependency csv-parse to v6.2.0 ([c969b49](https://github.com/tf2pickup-org/tf2pickup/commit/c969b49eff2b9bed2e275f25d3345253ce3e0eda))
* **deps:** update dependency csv-stringify to v6.7.0 ([de18252](https://github.com/tf2pickup-org/tf2pickup/commit/de1825248ca2ff2967fab4c6055c32407358d4d5))
* **deps:** update dependency motion to v12.38.0 ([8182b0c](https://github.com/tf2pickup-org/tf2pickup/commit/8182b0cb1c727cda16568b22312834e00e138c64))
* **deps:** update dependency sanitize-html to v2.17.2 ([3703a34](https://github.com/tf2pickup-org/tf2pickup/commit/3703a3473abba4e48b09dcc9c6e5f5773f750d4b))
* **deps:** update opentelemetry-js monorepo ([e2733bc](https://github.com/tf2pickup-org/tf2pickup/commit/e2733bc94b2c8a7297f219175bddd44a1fe5dea1))
* **deps:** update opentelemetry-js-contrib monorepo ([36c3863](https://github.com/tf2pickup-org/tf2pickup/commit/36c38636b2592304e8435345109ba65a71981413))
* **deps:** update tailwindcss monorepo to v4.2.2 ([defce24](https://github.com/tf2pickup-org/tf2pickup/commit/defce2468a87259c86f813c3b5109f1ddf1e12f5))
* **pick-teams:** add missing team-swap permutations for 4-player classes ([#560](https://github.com/tf2pickup-org/tf2pickup/issues/560)) ([7dd76bc](https://github.com/tf2pickup-org/tf2pickup/commit/7dd76bc604640138d226a7e8264cbdc373c55780))
* **quickserver:** initializes quickserver server with the map of the first lobby ([#556](https://github.com/tf2pickup-org/tf2pickup/issues/556)) ([79312a1](https://github.com/tf2pickup-org/tf2pickup/commit/79312a12c9225fbc47d1cf2296bf9517307206e8))

# [4.4.0](https://github.com/tf2pickup-org/tf2pickup/compare/4.3.0...4.4.0) (2026-03-16)


### Bug Fixes

* **deps:** update dependency cssnano to v7.1.3 ([4f23a87](https://github.com/tf2pickup-org/tf2pickup/commit/4f23a8781277610ace063550ec692e0886f8d77d))
* **deps:** update dependency es-toolkit to v1.45.1 ([#547](https://github.com/tf2pickup-org/tf2pickup/issues/547)) ([89c96e6](https://github.com/tf2pickup-org/tf2pickup/commit/89c96e69ed5d5e4862f130453a8a24eb41f867fe))
* **deps:** update dependency esbuild to v0.27.4 ([c362b47](https://github.com/tf2pickup-org/tf2pickup/commit/c362b47ec6fead5e16825d352bf48c373e978df1))
* **deps:** update dependency fastify to v5.8.2 ([7bf7a34](https://github.com/tf2pickup-org/tf2pickup/commit/7bf7a345cc253b07d97773c106e651da633d528e))
* **deps:** update dependency marked to v17.0.4 ([ba7a4a7](https://github.com/tf2pickup-org/tf2pickup/commit/ba7a4a7a99832739de743ed22a0c6b6ea2419362))
* **deps:** update dependency nanoid to v5.1.7 ([a092465](https://github.com/tf2pickup-org/tf2pickup/commit/a0924656e84e706e37299d66f9143833d213569e))
* record game server reassignment actor ([#552](https://github.com/tf2pickup-org/tf2pickup/issues/552)) ([241df43](https://github.com/tf2pickup-org/tf2pickup/commit/241df4328e24fed87ecb02cef5e88882063871db))


### Features

* **queue:** add admin skill tooltip to queue slots ([#545](https://github.com/tf2pickup-org/tf2pickup/issues/545)) ([b01245b](https://github.com/tf2pickup-org/tf2pickup/commit/b01245b8944a6f6e06ad6d5fe1d735cf8e33231d))

# [4.3.0](https://github.com/tf2pickup-org/tf2pickup/compare/4.2.0...4.3.0) (2026-03-14)


### Bug Fixes

* **static-game-servers:** respect server priority when selecting a free server ([#544](https://github.com/tf2pickup-org/tf2pickup/issues/544)) ([b1ca244](https://github.com/tf2pickup-org/tf2pickup/commit/b1ca24459bec02cbe98ae777a1bfb47c815f62b4))


### Features

* add SourceTV address and port to GameServer model and related functions ([#546](https://github.com/tf2pickup-org/tf2pickup/issues/546)) ([12f792d](https://github.com/tf2pickup-org/tf2pickup/commit/12f792d75a57d55f429177b0a22c190877a75014))

# [4.2.0](https://github.com/tf2pickup-org/tf2pickup/compare/4.1.2...4.2.0) (2026-03-13)


### Features

* add tf2-quick-server integration ([#543](https://github.com/tf2pickup-org/tf2pickup/issues/543)) ([c6a1b37](https://github.com/tf2pickup-org/tf2pickup/commit/c6a1b379d2a9dc2f3ae5084d50f901975cd47edc))
* **queue:** add admin-only clear queue button ([#542](https://github.com/tf2pickup-org/tf2pickup/issues/542)) ([d3227c1](https://github.com/tf2pickup-org/tf2pickup/commit/d3227c14e412c9aacd7aa5633baec1162aaa1a49))

## [4.1.2](https://github.com/tf2pickup-org/tf2pickup/compare/4.1.1...4.1.2) (2026-03-11)


### Bug Fixes

* **static-game-servers:** backfill missing ids ([#539](https://github.com/tf2pickup-org/tf2pickup/issues/539)) ([5378da8](https://github.com/tf2pickup-org/tf2pickup/commit/5378da85c4647df7f4e018113cacea3efc1760e7))
* **static-game-servers:** use real IP detection via proxy headers ([#541](https://github.com/tf2pickup-org/tf2pickup/issues/541)) ([4c6948c](https://github.com/tf2pickup-org/tf2pickup/commit/4c6948c13aa8566a9afa819aa01adab8c7ab7ac1))

## [4.1.1](https://github.com/tf2pickup-org/tf2pickup/compare/4.1.0...4.1.1) (2026-03-11)


### Bug Fixes

* add static game server status change discord notifications ([#538](https://github.com/tf2pickup-org/tf2pickup/issues/538)) ([777dfe9](https://github.com/tf2pickup-org/tf2pickup/commit/777dfe910aec8a37deaba8d239a4075fc2ae54e7))

# [4.1.0](https://github.com/tf2pickup-org/tf2pickup/compare/4.0.1...4.1.0) (2026-03-11)


### Bug Fixes

* **announcements:** sanitize HTML output to prevent XSS ([#537](https://github.com/tf2pickup-org/tf2pickup/issues/537)) ([62ede2c](https://github.com/tf2pickup-org/tf2pickup/commit/62ede2c48a5e2e48dcdad1b6a4898829e5b4ac16))
* **ci:** fetch full git history for release workflow ([#533](https://github.com/tf2pickup-org/tf2pickup/issues/533)) ([19f72e9](https://github.com/tf2pickup-org/tf2pickup/commit/19f72e9b6ed7b49974bb07aa317eccd57a73bd87))
* **discord:** prevent duplicate queue prompt messages via shared mutex ([#536](https://github.com/tf2pickup-org/tf2pickup/issues/536)) ([ad5f669](https://github.com/tf2pickup-org/tf2pickup/commit/ad5f66957ffd537a5aa4352cd187622a7ed34993))
* fix thumbnail url default value ([#532](https://github.com/tf2pickup-org/tf2pickup/issues/532)) ([6750876](https://github.com/tf2pickup-org/tf2pickup/commit/6750876d47bd29e41d69a1b4de19db6cc8773d31))
* **games:** prevent long game server names from breaking game page layout ([#534](https://github.com/tf2pickup-org/tf2pickup/issues/534)) ([d703e65](https://github.com/tf2pickup-org/tf2pickup/commit/d703e65c5b63d8173f3d4d69f86723a8ce592dce))


### Features

* emit event and notify admins on game server configure failure ([#535](https://github.com/tf2pickup-org/tf2pickup/issues/535)) ([ee752bd](https://github.com/tf2pickup-org/tf2pickup/commit/ee752bd864edaa2ea3bd1c2c05e6852da91f8596))

## 4.0.1 (2026-03-10)


### Bug Fixes

* lazy-load serveme.tf preferred region dropdown ([#531](https://github.com/tf2pickup-org/tf2pickup/issues/531)) ([85c1146](https://github.com/tf2pickup-org/tf2pickup/commit/85c114650f632d088d547259efaa17efbbe63ed0))

# [4.0.0](https://github.com/tf2pickup-org/tf2pickup/compare/4.0.0-rc.7...4.0.0) (2026-03-08)

### Features

* add tf2pickup.eu branding ([#515](https://github.com/tf2pickup-org/tf2pickup/issues/515)) ([d31d478](https://github.com/tf2pickup-org/tf2pickup/commit/d31d478787b82e3b2569dc22d1f2c10566ba7aa6))
