### [v9.15.3](https://github.com/felixmosh/bull-board/compare/v9.15.2...v9.15.3)

> 2026-12-30

### Bug Fixes
- keep a job scheduler's start date when its schedule is edited (#1571) (Injamul Islam) [`4276d76`](https://github.com/felixmosh/bull-board/pull/1571)

### [v9.15.2](https://github.com/felixmosh/bull-board/compare/v9.15.1...v9.15.2)

> 2026-12-30

### Bug Fixes
- preserve parent prefixes when inferring the dashboard base path (#1572) (Lucas Oliveira) [`b2aa574`](https://github.com/felixmosh/bull-board/pull/1572)

### [v9.15.1](https://github.com/felixmosh/bull-board/compare/v9.15.0...v9.15.1)

> 2026-12-23

### Bug Fixes
- test warning, changing state outside of act (Felix Mosheev) [`4d97918`](https://github.com/felixmosh/bull-board/commit/4d97918ef76f4b101e9c14c137b89653a2744c34)
- offer Clean on stuck and unknown jobs (#1568) (Aleksander Stós) [`57f52d1`](https://github.com/felixmosh/bull-board/pull/1568)
- show a queue whose name is also a group prefix (#1569) (Injamul Islam) [`97dc6b4`](https://github.com/felixmosh/bull-board/pull/1569)

### Dependency Updates
- bump http-cache-semantics in /examples/with-elysia (@dependabot[bot]) [`f032a51`](https://github.com/felixmosh/bull-board/commit/f032a51f27ca3f217f2fb749505a5fa4a6c48f4f)
- bump es-toolkit (#1570) (@dependabot[bot]) [`db75316`](https://github.com/felixmosh/bull-board/pull/1570)
- bump semver (#1559) (@dependabot[bot]) [`259ff18`](https://github.com/felixmosh/bull-board/pull/1559)

### Chores
- bump deps. (Felix Mosheev) [`df066a7`](https://github.com/felixmosh/bull-board/commit/df066a7fb638e9d01cdbf13c2fcdd4bcfd4bb6ed)

### [v9.15.0](https://github.com/felixmosh/bull-board/compare/v9.14.0...v9.15.0)

> 2026-12-20

### Features
- bump deps (Felix Mosheev) [`076cf93`](https://github.com/felixmosh/bull-board/commit/076cf93c301a450a82c0088e7d3b201217c199c7)
- filter and open jobs by id on every queue, and index return values (#1562) (Aleksander Stós) [`8d14268`](https://github.com/felixmosh/bull-board/pull/1562)
- add @bull-board/search-redis, a Redis index for job search (#1547) (Aleksander Stós) [`9c00f15`](https://github.com/felixmosh/bull-board/pull/1547)
- add job search through a per-queue search provider (#1541) (Aleksander Stós) [`bf6dfb1`](https://github.com/felixmosh/bull-board/pull/1541)

### Bug Fixes
- revert @xyflow/react to v12 (Felix Mosheev) [`0f04047`](https://github.com/felixmosh/bull-board/commit/0f0404724e95c44c69dac4615e220bfa616e7ff6)
- improve workspace trust npm auth handling (Felix Mosheev) [`3916711`](https://github.com/felixmosh/bull-board/commit/39167116583427330bc705c75d2b137753eb52b6)

### Dependency Updates
- bump the minor-and-patch group and fix the resulting build breaks (#1554) (Aleksander Stós) [`9f2fdc7`](https://github.com/felixmosh/bull-board/pull/1554)
- bump cross-spawn in /examples/with-express (#1552) (@dependabot[bot]) [`aad9c31`](https://github.com/felixmosh/bull-board/pull/1552)
- bump the security group across 1 directory with 3 updates (#1551) (@dependabot[bot]) [`c286b8d`](https://github.com/felixmosh/bull-board/pull/1551)
- bump tar from 7.5.16 to 7.5.24 in /examples/with-elysia (#1549) (@dependabot[bot]) [`699718b`](https://github.com/felixmosh/bull-board/pull/1549)

### [v9.14.0](https://github.com/felixmosh/bull-board/compare/v9.13.2...v9.14.0)

> 2026-11-21

### Features
- serve BullMQ v6 queues stored in PostgreSQL (#1537) (Aleksander Stós) [`dcf070f`](https://github.com/felixmosh/bull-board/pull/1537)

### Bug Fixes
- make h3 an optional peer so the host app's copy is used (#1543) (Aleksander Stós) [`7990812`](https://github.com/felixmosh/bull-board/pull/1543)
- keep the job flow card at a fixed height with long job data (#1539) (Aleksander Stós) [`6a77335`](https://github.com/felixmosh/bull-board/pull/1539)

### [v9.13.2](https://github.com/felixmosh/bull-board/compare/v9.13.1...v9.13.2)

> 2026-11-16

### Bug Fixes
- dedupe lock file (Felix Mosheev) [`16ab34f`](https://github.com/felixmosh/bull-board/commit/16ab34f0bc6dabbe86ab9e8f4e6a96bd95e4941d)
- build fails due to missing typescript (Felix Mosheev) [`383a529`](https://github.com/felixmosh/bull-board/commit/383a529be41a991751a612d060d88cdc8e287897)
- stop delayed-job wait inflation, latency double counts and purged history returning (#1532) (Aleksander Stós) [`05668ea`](https://github.com/felixmosh/bull-board/pull/1532)
- TLS for every connection mode, including --cluster (#1531) (Aleksander Stós) [`b4bae36`](https://github.com/felixmosh/bull-board/pull/1531)

### Dependency Updates
- bump the minor-and-patch group with 21 updates (#1534) (@dependabot[bot]) [`c176dab`](https://github.com/felixmosh/bull-board/pull/1534)

### Documentation
- mention express-compatible frameworks (#1533) (Nigro Simone) [`ef0ddac`](https://github.com/felixmosh/bull-board/pull/1533)

### [v9.13.1](https://github.com/felixmosh/bull-board/compare/v9.13.0...v9.13.1)

> 2026-11-12

### Bug Fixes
- install the arm64 dependencies without emulating node (#1529) (Aleksander Stós) [`fa3f1bd`](https://github.com/felixmosh/bull-board/pull/1529)
- check only visible queues for workers, a few at a time with a short cache (#1528) (Aleksander Stós) [`165b7fa`](https://github.com/felixmosh/bull-board/pull/1528)

### [v9.13.0](https://github.com/felixmosh/bull-board/compare/v9.12.0...v9.13.0)

> 2026-11-10

### Features
- per-theme boardLogo with light and dark variants (#1527) (Aleksander Stós) [`24e4483`](https://github.com/felixmosh/bull-board/pull/1527)

### Dependency Updates
- bump the minor-and-patch group with 20 updates (#1524) (@dependabot[bot]) [`6a2fe12`](https://github.com/felixmosh/bull-board/pull/1524)

### Refactoring
- normalize boardLogo type and logic. (Felix Mosheev) [`31d5b77`](https://github.com/felixmosh/bull-board/commit/31d5b778072d8d18c06dccdcdf1052b9647fe2d1)

### [v9.12.0](https://github.com/felixmosh/bull-board/compare/v9.11.0...v9.12.0)

> 2026-11-08

### Bug Fixes
- safer destructive confirms, accessible names and contrast across the board (#1520) (Aleksander Stós) [`744ff44`](https://github.com/felixmosh/bull-board/pull/1520)
- keep retrying when retried jobs fail again during retry-all (#1519) (Aleksander Stós) [`2563c32`](https://github.com/felixmosh/bull-board/pull/1519)

### Dependency Updates
- bump follow-redirects (#1515) (@dependabot[bot]) [`6e1b751`](https://github.com/felixmosh/bull-board/pull/1515)

### [v9.11.0](https://github.com/felixmosh/bull-board/compare/v9.10.5...v9.11.0)

> 2026-11-01

### Features
- allow creating job schedulers (#1512) (Vlad Maidov) [`1f0c8ef`](https://github.com/felixmosh/bull-board/pull/1512)

### Dependency Updates
- bump the security group across 1 directory with 3 updates (#1511) (@dependabot[bot]) [`2472269`](https://github.com/felixmosh/bull-board/pull/1511)
- bump ip-address in /examples/with-elysia (#1510) (@dependabot[bot]) [`4951f61`](https://github.com/felixmosh/bull-board/pull/1510)
- bump fastify (#1509) (@dependabot[bot]) [`2465e27`](https://github.com/felixmosh/bull-board/pull/1509)

### Chores
- deps bump (Felix Mosheev) [`5ddc6b8`](https://github.com/felixmosh/bull-board/commit/5ddc6b89421a6970c0bd8c4df3ba4165b00823a2)

### [v9.10.5](https://github.com/felixmosh/bull-board/compare/v9.10.4...v9.10.5)

> 2026-10-22

### Features
- sort the schedulers table by column (#1490) (Pranav Vaswani) [`622ccab`](https://github.com/felixmosh/bull-board/pull/1490)
- sort the schedulers table by column (#1490) (Pranav Vaswani) [`622ccab`](https://github.com/felixmosh/bull-board/commit/622ccab2834a1c305a7490287817d7af77ba81bb)

### Dependency Updates
- bump proxy-addr from 2.0.7 to 2.0.8 in /examples/with-sails (#1480) (@dependabot[bot]) [`62368d5`](https://github.com/felixmosh/bull-board/pull/1480)
- bump i18next-locales-sync from 2.1.1 to 3.0.4 (#1501) (@dependabot[bot]) [`ac52e44`](https://github.com/felixmosh/bull-board/pull/1501)
- bump hono from 4.13.7 to 4.13.13 in /examples/with-sails (#1494) (@dependabot[bot]) [`bed8983`](https://github.com/felixmosh/bull-board/pull/1494)
- bump hono from 4.12.34 to 4.13.11 in /examples/with-hono (#1493) (@dependabot[bot]) [`bc4e354`](https://github.com/felixmosh/bull-board/pull/1493)
- bump the security group across 1 directory with 5 updates (#1499) (@dependabot[bot]) [`1a0724b`](https://github.com/felixmosh/bull-board/pull/1499)
- bump follow-redirects from 1.16.0 to 1.16.1 (#1492) (@dependabot[bot]) [`50c5364`](https://github.com/felixmosh/bull-board/pull/1492)
- bump hono from 4.13.10 to 4.13.11 (#1495) (@dependabot[bot]) [`8ccd390`](https://github.com/felixmosh/bull-board/pull/1495)
- bump launch-editor from 2.14.1 to 2.14.2 (#1498) (@dependabot[bot]) [`4d052f4`](https://github.com/felixmosh/bull-board/pull/1498)
- bump markdown-it from 14.2.0 to 14.3.3 (#1497) (@dependabot[bot]) [`5c39de5`](https://github.com/felixmosh/bull-board/pull/1497)
- bump nanoid from 6.0.1 to 6.0.2 (#1478) (@dependabot[bot]) [`3421172`](https://github.com/felixmosh/bull-board/pull/1478)

### Chores
- group dependabot updates and ignore @types/node and @nestjs majors (#1496) (Aleksander Stós) [`7f15d1b`](https://github.com/felixmosh/bull-board/pull/1496)

### [v9.10.4](https://github.com/felixmosh/bull-board/compare/v9.10.3...v9.10.4)

> 2026-10-05

### Bug Fixes
- add bun to release workflow (Felix Mosheev) [`79c350c`](https://github.com/felixmosh/bull-board/commit/79c350c1d437d5cbffbf8e05b054c3dbdc5eb9fc)

### Dependency Updates
- bump pg from 8.23.0 to 8.23.1 (#1475) (@dependabot[bot]) [`01bddac`](https://github.com/felixmosh/bull-board/pull/1475)
- bump brace-expansion in /examples/with-sails (#1469) (@dependabot[bot]) [`3973225`](https://github.com/felixmosh/bull-board/pull/1469)
- bump brace-expansion from 1.1.16 to 1.1.21 (#1470) (@dependabot[bot]) [`1ec88ae`](https://github.com/felixmosh/bull-board/pull/1470)
- bump fast-uri from 3.1.7 to 3.1.8 (#1471) (@dependabot[bot]) [`263140d`](https://github.com/felixmosh/bull-board/pull/1471)
- bump engine.io from 6.6.8 to 6.6.11 (#1472) (@dependabot[bot]) [`8dd392d`](https://github.com/felixmosh/bull-board/pull/1472)

### [v9.10.3](https://github.com/felixmosh/bull-board/compare/v9.10.2...v9.10.3)

> 2026-10-02

### Bug Fixes
- release flow (Felix Mosheev) [`c030fa5`](https://github.com/felixmosh/bull-board/commit/c030fa5b6ecf9d504011b862bc6d579d78283349)
- list postgres workers instead of reporting them unknown (#1465) (Aleksander Stós) [`bfa17d7`](https://github.com/felixmosh/bull-board/pull/1465)
- resolve @bull-board/ui without eval so ESM bundles can start (#1474) (Aleksander Stós) [`f346e11`](https://github.com/felixmosh/bull-board/pull/1474)

### Dependency Updates
- bump fast-uri in /examples/with-fastify-visibility-guard (#1468) (@dependabot[bot]) [`0bfe8a4`](https://github.com/felixmosh/bull-board/pull/1468)
- bump fast-uri from 2.4.6 to 2.4.7 in /examples/with-fastify (#1467) (@dependabot[bot]) [`d32e373`](https://github.com/felixmosh/bull-board/pull/1467)
- bump undici in /examples/with-express-csrf (#1466) (@dependabot[bot]) [`d88e0c9`](https://github.com/felixmosh/bull-board/pull/1466)

### [v9.10.2](https://github.com/felixmosh/bull-board/compare/v9.10.1...v9.10.2)

> 2026-09-29

### Bug Fixes
- rollback release-it version to 19.2.4 (Felix Mosheev) [`89c6d56`](https://github.com/felixmosh/bull-board/commit/89c6d567a97306ee8b8ea7bb8d295bb4b8366450)

### Dependency Updates
- bump undici in /examples/with-express-auth (#1457) (@dependabot[bot]) [`db5b1c2`](https://github.com/felixmosh/bull-board/pull/1457)
- bump elysia from 1.4.28 to 1.4.29 in /examples/with-elysia (#1450) (@dependabot[bot]) [`4b966d6`](https://github.com/felixmosh/bull-board/pull/1450)
- bump ip-address from 10.4.0 to 10.7.2 (#1459) (@dependabot[bot]) [`967acd6`](https://github.com/felixmosh/bull-board/pull/1459)
- bump multer and @nestjs/platform-express (#1456) (@dependabot[bot]) [`f5d0a43`](https://github.com/felixmosh/bull-board/pull/1456)
- bump ip-address in /examples/with-elysia (#1455) (@dependabot[bot]) [`8c68dd9`](https://github.com/felixmosh/bull-board/pull/1455)
- bump dependencies and unblock the failing dependabot PRs (#1451) (Aleksander Stós) [`37d7691`](https://github.com/felixmosh/bull-board/pull/1451)
- bump undici in /examples/with-fastify-auth (#1458) (@dependabot[bot]) [`e1fe52e`](https://github.com/felixmosh/bull-board/pull/1458)

### Documentation
- explain empty job lists behind a proxy that drops the query string (#1449) (Aleksander Stós) [`13f8309`](https://github.com/felixmosh/bull-board/pull/1449)

### [v9.10.1](https://github.com/felixmosh/bull-board/compare/v9.10.0...v9.10.1)

> 2026-09-12

### Bug Fixes
- name flow nodes as the board registered them (#1446) (Aleksander Stós) [`9e7b22b`](https://github.com/felixmosh/bull-board/pull/1446)

### Dependency Updates
- bump hono from 4.12.25 to 4.13.7 in /examples/with-sails (#1440) (@dependabot[bot]) [`5900909`](https://github.com/felixmosh/bull-board/pull/1440)

### Chores
- remove dead files, correct stale docs, and bring the examples to v9 (#1445) (Aleksander Stós) [`69f8370`](https://github.com/felixmosh/bull-board/pull/1445)

### [v9.10.0](https://github.com/felixmosh/bull-board/compare/v9.9.0...v9.10.0)

> 2026-09-10

### Features
- derive request and response types from valibot schemas and validate requests (#1443) (Aleksander Stós) [`2a1a6f0`](https://github.com/felixmosh/bull-board/pull/1443)
- connect to a Redis Cluster (#1437) (Aleksander Stós) [`889979a`](https://github.com/felixmosh/bull-board/pull/1437)

### Bug Fixes
- report the whole cluster in redis stats, not one arbitrary node (#1438) (Aleksander Stós) [`5382cac`](https://github.com/felixmosh/bull-board/pull/1438)

### Dependency Updates
- bump js-yaml in /examples/with-nestjs (#1442) (@dependabot[bot]) [`3bf7a27`](https://github.com/felixmosh/bull-board/pull/1442)
- bump js-yaml from 3.15.1 to 3.15.2 (#1441) (@dependabot[bot]) [`4f7c48a`](https://github.com/felixmosh/bull-board/pull/1441)
- bump js-yaml from 4.3.0 to 4.3.2 in /examples/with-sails (#1439) (@dependabot[bot]) [`ec55626`](https://github.com/felixmosh/bull-board/pull/1439)

### [v9.9.0](https://github.com/felixmosh/bull-board/compare/v9.8.0...v9.9.0)

> 2026-09-08

### Features
- document the HTTP API with a generated OpenAPI spec (#1431) (Aleksander Stós) [`15c26e6`](https://github.com/felixmosh/bull-board/pull/1431)

### Bug Fixes
- support Redis Cluster and a configurable key namespace (#1436) (Aleksander Stós) [`95bfdf0`](https://github.com/felixmosh/bull-board/pull/1436)

### [v9.8.0](https://github.com/felixmosh/bull-board/compare/v9.7.0...v9.8.0)

> 2026-09-03

### Features
- connect through Redis Sentinel (#1429) (Aleksander Stós) [`74deb7b`](https://github.com/felixmosh/bull-board/pull/1429)
- run a job scheduler on demand from the schedulers view (#1430) (Aleksander Stós) [`ac43daf`](https://github.com/felixmosh/bull-board/pull/1430)

### Bug Fixes
- wait on the metrics row, not the completed count, in the postgres matrix test (#1428) (Aleksander Stós) [`551291e`](https://github.com/felixmosh/bull-board/pull/1428)

### [v9.7.0](https://github.com/felixmosh/bull-board/compare/v9.6.1...v9.7.0)

> 2026-09-03

### Features
- historical metrics behind --history (#1427) (Aleksander Stós) [`ae851cf`](https://github.com/felixmosh/bull-board/pull/1427)
- render job flows as a pannable graph and bound the flow read (#1412) (Aleksander Stós) [`900fdfd`](https://github.com/felixmosh/bull-board/pull/1412)
- support NestJS 12 (#1411) (Aleksander Stós) [`884b0b0`](https://github.com/felixmosh/bull-board/pull/1411)
- support h3 2.x (#1413) (Aleksander Stós) [`0b12358`](https://github.com/felixmosh/bull-board/pull/1413)

### Dependency Updates
- bump fast-uri in /examples/with-fastify-auth (#1415) (@dependabot[bot]) [`0cd5ec7`](https://github.com/felixmosh/bull-board/pull/1415)
- bump fast-uri from 2.4.4 to 2.4.6 in /examples/with-fastify (#1416) (@dependabot[bot]) [`d82d30d`](https://github.com/felixmosh/bull-board/pull/1416)
- bump @humanfs/node in /examples/with-nestjs (#1426) (@dependabot[bot]) [`ecd0c33`](https://github.com/felixmosh/bull-board/pull/1426)
- bump fast-uri from 3.1.5 to 3.1.7 in /examples/with-sails (#1420) (@dependabot[bot]) [`7a5aed4`](https://github.com/felixmosh/bull-board/pull/1420)
- bump qs from 6.15.2 to 6.16.0 in /examples/with-nestjs (#1425) (@dependabot[bot]) [`35a55c8`](https://github.com/felixmosh/bull-board/pull/1425)
- bump fast-uri in /examples/with-fastify-visibility-guard (#1417) (@dependabot[bot]) [`9d32959`](https://github.com/felixmosh/bull-board/pull/1417)
- bump fastify in /examples/with-fastify-auth (#1418) (@dependabot[bot]) [`cff9e7e`](https://github.com/felixmosh/bull-board/pull/1418)
- bump fastify in /examples/with-fastify (#1419) (@dependabot[bot]) [`5b5a393`](https://github.com/felixmosh/bull-board/pull/1419)
- bump fast-uri from 3.1.5 to 3.1.7 (#1421) (@dependabot[bot]) [`a172474`](https://github.com/felixmosh/bull-board/pull/1421)
- bump @humanfs/node in /examples/with-sails (#1424) (@dependabot[bot]) [`a6c222c`](https://github.com/felixmosh/bull-board/pull/1424)
- bump browserslist in /examples/with-nestjs (#1409) (@dependabot[bot]) [`b1c1b63`](https://github.com/felixmosh/bull-board/pull/1409)
- bump qs in /examples/with-express-auth (#1422) (@dependabot[bot]) [`dd46d6b`](https://github.com/felixmosh/bull-board/pull/1422)
- bump fastify in /examples/with-fastify-visibility-guard (#1423) (@dependabot[bot]) [`10c0a3c`](https://github.com/felixmosh/bull-board/pull/1423)
- bump browserslist from 4.28.2 to 4.28.8 (#1410) (@dependabot[bot]) [`4ea5377`](https://github.com/felixmosh/bull-board/pull/1410)
- bump browserslist in /examples/with-nestjs-module (#1408) (@dependabot[bot]) [`db12386`](https://github.com/felixmosh/bull-board/pull/1408)

### [v9.6.1](https://github.com/felixmosh/bull-board/compare/v9.6.0...v9.6.1)

> 2026-09-01

### Features
- an All tab on the overview, and concurrency and rate limit editable from the queue info panel (#1404) (Aleksander Stós) [`aa075ac`](https://github.com/felixmosh/bull-board/pull/1404)

### Bug Fixes
- wait for the whole release tree to be installable (#1403) (Aleksander Stós) [`8c70b87`](https://github.com/felixmosh/bull-board/pull/1403)

### Dependency Updates
- bump @testing-library/react from 16.3.2 to 16.3.3 (#1399) (@dependabot[bot]) [`ce51566`](https://github.com/felixmosh/bull-board/pull/1399)

### Documentation
- refresh the landing page, correct four wrong statements, and reshoot the screenshots at v9.6.0 (#1405) (Aleksander Stós) [`0f57ebc`](https://github.com/felixmosh/bull-board/pull/1405)

### [v9.6.0](https://github.com/felixmosh/bull-board/compare/v9.5.0...v9.6.0)

> 2026-08-30

### Features
- publish an official image for the standalone CLI (#1398) (Aleksander Stós) [`accbb26`](https://github.com/felixmosh/bull-board/pull/1398)
- add before/after hooks for fine-grained request access control (#1382) (Riya Kaurav) [`509e23c`](https://github.com/felixmosh/bull-board/pull/1382)

### Bug Fixes
- give each jest worker its own redis database (#1393) (Aleksander Stós) [`a4ba8c9`](https://github.com/felixmosh/bull-board/pull/1393)

### Chores
- drop committed screenshot artifacts and dead code (#1395) (Aleksander Stós) [`e20b0f5`](https://github.com/felixmosh/bull-board/pull/1395)

### [v9.5.0](https://github.com/felixmosh/bull-board/compare/v9.4.0...v9.5.0)

> 2026-08-26

### Features
- remove the unprocessed children a parent is stuck on (#1390) (Aleksander Stós) [`63de448`](https://github.com/felixmosh/bull-board/pull/1390)
- surface the job diagnostics BullMQ already reports (#1386) (Aleksander Stós) [`de7d325`](https://github.com/felixmosh/bull-board/pull/1386)
- queue rate limits, and clearing one a worker has tripped (#1387) (Aleksander Stós) [`7189b1c`](https://github.com/felixmosh/bull-board/pull/1387)
- show ignored and failed children in the flow view (#1388) (Aleksander Stós) [`de7cb51`](https://github.com/felixmosh/bull-board/pull/1388)
- reschedule a delayed job and reprioritise a prioritized one (#1389) (Aleksander Stós) [`d5da85e`](https://github.com/felixmosh/bull-board/pull/1389)
- widen the BullMQ peer range to ^5.56.0 and test the floor in CI (#1383) (Aleksander Stós) [`c8742d2`](https://github.com/felixmosh/bull-board/pull/1383)

### Bug Fixes
- set state out of act block (Felix Mosheev) [`c812830`](https://github.com/felixmosh/bull-board/commit/c812830c47c0c3ba7b3bfd4f71ae5af156f93891)
- use unique jest worker ID instead of pid (Felix Mosheev) [`8d2457f`](https://github.com/felixmosh/bull-board/commit/8d2457f1e2c995f57219a10094c297358f65202e)
- adopt an injected client from any copy of ioredis (#1391) (Aleksander Stós) [`682f1d9`](https://github.com/felixmosh/bull-board/pull/1391)
- move to ioredis 6 alongside bull 4 and bullmq 5 (#1385) (Aleksander Stós) [`22399fe`](https://github.com/felixmosh/bull-board/pull/1385)

### Chores
- bump deps (Felix Mosheev) [`0044a53`](https://github.com/felixmosh/bull-board/commit/0044a5385519a3285c6d75b3f3cc9e9b9d68adc6)

### [v9.4.0](https://github.com/felixmosh/bull-board/compare/v9.3.3...v9.4.0)

> 2026-08-22

### Features
- let settings hide the environment badge (#1376) (Andrey Nazarenko) [`fa07f95`](https://github.com/felixmosh/bull-board/pull/1376)
- follow system theme from a settings dropdown (#1377) (Andrey Nazarenko) [`a65f033`](https://github.com/felixmosh/bull-board/pull/1377)

### Bug Fixes
- close the FlowProducer before reassigning it in job-flow tests (#1375) (Vaibhav Srivastava) [`a276315`](https://github.com/felixmosh/bull-board/pull/1375)
- close the FlowProducer before reassigning it in job-flow tests (#1375) (Vaibhav Srivastava) [`a276315`](https://github.com/felixmosh/bull-board/commit/a276315728eee9ed221f470aeef52c558a5ff484)

### Refactoring
- speedup tests with timeout (Felix Mosheev) [`175173f`](https://github.com/felixmosh/bull-board/commit/175173fe4f494f1065619a83519f4c882e1ac331)

### [v9.3.3](https://github.com/felixmosh/bull-board/compare/v9.3.2...v9.3.3)

> 2026-08-22

### Bug Fixes
- Metrics history table header wrapped on some langs, closes #1373 (Felix Mosheev) [`9895d0d`](https://github.com/felixmosh/bull-board/commit/9895d0d0a3b5b42729a2a8eccc386415cec914c8)

### [v9.3.2](https://github.com/felixmosh/bull-board/compare/v9.3.1...v9.3.2)

> 2026-08-19

### Dependency Updates
- bump zustand to v5 (#1372) (Aleksander Stós) [`fdbabf5`](https://github.com/felixmosh/bull-board/pull/1372)

### [v9.3.1](https://github.com/felixmosh/bull-board/compare/v9.3.0...v9.3.1)

> 2026-08-19

### Bug Fixes
- select checked icon was broken (Felix Mosheev) [`d4e30e3`](https://github.com/felixmosh/bull-board/commit/d4e30e396793547e8dbde396d497211043b695b5)

### Chores
- bump deps (Felix Mosheev) [`4bb57a2`](https://github.com/felixmosh/bull-board/commit/4bb57a2f892b14c8e1784ca972d042421ee6b59d)

### Other Changes
- rollback: ioredis to v6 (Felix Mosheev) [`55fcb12`](https://github.com/felixmosh/bull-board/commit/55fcb12cb676267bd2772c592b419f93aabfff87)
### [v9.3.0](https://github.com/felixmosh/bull-board/compare/v9.2.0...v9.3.0)

> 2026-08-18

### Features
- standalone dashboard via npx @bull-board/cli (#1351) (Aleksander Stós) [`2f3d88d`](https://github.com/felixmosh/bull-board/pull/1351)
- finish the Base UI component migration (#1366) (Aleksander Stós) [`f6bd862`](https://github.com/felixmosh/bull-board/pull/1366)

### Bug Fixes
- add typescript as devDep (Felix Mosheev) [`c642f68`](https://github.com/felixmosh/bull-board/commit/c642f68fb6f7236312bd640f65fa11d73bbaf1a5)
- focus-visible leaked styles into cm-content (Felix Mosheev) [`41adfc7`](https://github.com/felixmosh/bull-board/commit/41adfc791cfc4ed688b43138a2a65b215f885b53)
- update lock (Felix Mosheev) [`661fde8`](https://github.com/felixmosh/bull-board/commit/661fde8a87928892c9168b1364156cae4f526f6a)
- correct throughput and latency for postgres-backed queues (#1368) (Aleksander Stós) [`cec5535`](https://github.com/felixmosh/bull-board/pull/1368)
- move the schedulers link into the queue tab row (#1367) (Aleksander Stós) [`e0cab90`](https://github.com/felixmosh/bull-board/pull/1367)

### [v9.2.0](https://github.com/felixmosh/bull-board/compare/v9.1.0...v9.2.0)

> 2026-08-18

### Features
- replace custom SVG icons with Lucide (#1350) (Andrey Nazarenko) [`41595e3`](https://github.com/felixmosh/bull-board/pull/1350)

### Bug Fixes
- update lock (Felix Mosheev) [`b0724b5`](https://github.com/felixmosh/bull-board/commit/b0724b58cebe4fcfddafa3ec65159a99a482f6ac)

### [v9.1.0](https://github.com/felixmosh/bull-board/compare/v9.0.1...v9.1.0)

> 2026-08-18

### Features
- let uiConfig set the default job details tab (#1362) (Aleksander Stós) [`5312060`](https://github.com/felixmosh/bull-board/pull/1362)

### Bug Fixes
- stop the environment badge clipping the queue title (#1364) (Aleksander Stós) [`b2e71b8`](https://github.com/felixmosh/bull-board/pull/1364)

### Documentation
- reshoot every asset at v9 and add a whitelabel guide (#1360) (Aleksander Stós) [`2e454f2`](https://github.com/felixmosh/bull-board/pull/1360)

### [v9.0.1](https://github.com/felixmosh/bull-board/compare/v9.0.0...v9.0.1)

> 2026-08-18

### Features
- support a custom icon per miscLinks entry (#1363) (Aleksander Stós) [`ab221c3`](https://github.com/felixmosh/bull-board/pull/1363)
- move Tooltip onto Base UI (#1358) (Aleksander Stós) [`ed432bf`](https://github.com/felixmosh/bull-board/pull/1358)
- move SelectField onto Base UI Select (#1357) (Aleksander Stós) [`43a3f2b`](https://github.com/felixmosh/bull-board/pull/1357)
- show schedulers, latency, job data schema and default job options (#1365) (Aleksander Stós) [`d8f3d25`](https://github.com/felixmosh/bull-board/pull/1365)

### Bug Fixes
- mobile menu was broken (Felix Mosheev) [`aee3fa9`](https://github.com/felixmosh/bull-board/commit/aee3fa971665f57dc50fa9e400181565e981f2c6)
- make focus-visible styles more like inputs (Felix Mosheev) [`07934ad`](https://github.com/felixmosh/bull-board/commit/07934ad64311da741c2547b45c5d27416fbbbfc5)
- restore the checkbox styling the token rename dropped (#1359) (Aleksander Stós) [`61014ad`](https://github.com/felixmosh/bull-board/pull/1359)
- keep bull repeatables armed when cleaning delayed jobs (#1361) (Aleksander Stós) [`ef6a4af`](https://github.com/felixmosh/bull-board/pull/1361)

### Refactoring
- use css nesting (Felix Mosheev) [`5c4fbee`](https://github.com/felixmosh/bull-board/commit/5c4fbee2a045d8cf6be92c868be65a965e90213c)

## [v9.0.0](https://github.com/felixmosh/bull-board/compare/v8.6.1...v9.0.0)

> 2026-08-17

### Features
- design token theming with whitelabel overrides and a visual refresh (#1306) (Aleksander Stós) [`937b961`](https://github.com/felixmosh/bull-board/pull/1306)
- force option for obliterating a queue with active jobs (#1307) (Nikola Madic) [`2d62cba`](https://github.com/felixmosh/bull-board/pull/1307)

### Bug Fixes
- align hover styles (Felix Mosheev) [`8187696`](https://github.com/felixmosh/bull-board/commit/8187696ffa695c2f4f0216abf151e8271c51d57c)

### Dependency Updates
- bump @hono/node-server in /examples/with-sails (#1355) (@dependabot[bot]) [`9235854`](https://github.com/felixmosh/bull-board/pull/1355)
- bump nanoid from 6.0.0 to 6.0.1 (#1353) (@dependabot[bot]) [`16ba3a8`](https://github.com/felixmosh/bull-board/pull/1353)
- bump @hono/node-server in /examples/with-hono (#1348) (@dependabot[bot]) [`aa77636`](https://github.com/felixmosh/bull-board/pull/1348)

### Refactoring
- extract links for metricsHistory and jobSchedulers (Felix Mosheev) [`89543d9`](https://github.com/felixmosh/bull-board/commit/89543d9d55ac6f875b7abad3a4b165f0233041ec)

### [v8.6.1](https://github.com/felixmosh/bull-board/compare/v8.6.0...v8.6.1)

> 2026-08-12

### Features
- add Russian (ru-RU) locale (#1345) (Andrey Nazarenko) [`6679dfe`](https://github.com/felixmosh/bull-board/pull/1345)

### Bug Fixes
- count grouped jobs, not groups, in BullMQProAdapter (#1347) (Igor Savin) [`9cbcddd`](https://github.com/felixmosh/bull-board/pull/1347)
- drop status-set ids that no longer resolve, and report them (#1330) (Aleksander Stós) [`794dcc4`](https://github.com/felixmosh/bull-board/pull/1330)
- count grouped jobs, not groups, in BullMQProAdapter (#1347) (Igor Savin) [`9cbcddd`](https://github.com/felixmosh/bull-board/commit/9cbcddda32d1c619e300d74dfa636cfa430ef2de)

### Dependency Updates
- bump hono from 4.12.34 to 4.13.0 (#1333) (@dependabot[bot]) [`f695faa`](https://github.com/felixmosh/bull-board/pull/1333)
- bump hono from 4.12.27 to 4.12.34 in /examples/with-hono (#1343) (@dependabot[bot]) [`d1cce5a`](https://github.com/felixmosh/bull-board/pull/1343)
- bump concurrently from 10.0.3 to 10.0.4 (#1342) (@dependabot[bot]) [`fcc240e`](https://github.com/felixmosh/bull-board/pull/1342)
- bump @types/pg from 8.20.3 to 8.20.4 (#1340) (@dependabot[bot]) [`7b24945`](https://github.com/felixmosh/bull-board/pull/1340)
- bump @base-ui/react from 1.6.0 to 1.7.0 (#1339) (@dependabot[bot]) [`3c931da`](https://github.com/felixmosh/bull-board/pull/1339)
- bump js-yaml from 3.15.0 to 3.15.1 (#1338) (@dependabot[bot]) [`6de2ddb`](https://github.com/felixmosh/bull-board/pull/1338)
- bump @hapi/hapi from 21.4.9 to 21.4.10 (#1337) (@dependabot[bot]) [`03159d5`](https://github.com/felixmosh/bull-board/pull/1337)
- bump oxfmt from 0.59.0 to 0.62.0 (#1335) (@dependabot[bot]) [`373d2a2`](https://github.com/felixmosh/bull-board/pull/1335)
- bump i18next-http-backend from 4.0.0 to 4.0.1 (#1334) (@dependabot[bot]) [`b4ea1f2`](https://github.com/felixmosh/bull-board/pull/1334)
- bump @rspress/core from 2.0.18 to 2.0.19 (#1332) (@dependabot[bot]) [`ce73de4`](https://github.com/felixmosh/bull-board/pull/1332)
- bump axios from 1.18.1 to 1.19.0 (#1331) (@dependabot[bot]) [`608a1e8`](https://github.com/felixmosh/bull-board/pull/1331)
- bump fast-uri from 3.1.2 to 3.1.5 in /examples/with-nestjs (#1328) (@dependabot[bot]) [`6c9aa4f`](https://github.com/felixmosh/bull-board/pull/1328)
- bump brace-expansion in /examples/with-sails (#1326) (@dependabot[bot]) [`5456f2a`](https://github.com/felixmosh/bull-board/pull/1326)

### [v8.6.0](https://github.com/felixmosh/bull-board/compare/v8.5.0...v8.6.0)

> 2026-08-05

### Features
- support BullMQ v6 (#1316) (Aleksander Stós) [`66d3520`](https://github.com/felixmosh/bull-board/pull/1316)

### Bug Fixes
- pass queue prefix to FlowProducer in flow provider (#1327) (Kasper Wissendorf) [`db46a6e`](https://github.com/felixmosh/bull-board/pull/1327)

### Dependency Updates
- bump fast-uri in /examples/with-fastify-visibility-guard (#1318) (@dependabot[bot]) [`4103287`](https://github.com/felixmosh/bull-board/pull/1318)
- bump fast-uri from 3.1.3 to 3.1.5 in /examples/with-sails (#1325) (@dependabot[bot]) [`a170ead`](https://github.com/felixmosh/bull-board/pull/1325)
- bump fast-uri from 3.1.4 to 3.1.5 (#1324) (@dependabot[bot]) [`5a53e29`](https://github.com/felixmosh/bull-board/pull/1324)
- bump undici in /examples/with-express-csrf (#1319) (@dependabot[bot]) [`efb68cc`](https://github.com/felixmosh/bull-board/pull/1319)
- bump undici in /examples/with-fastify-auth (#1320) (@dependabot[bot]) [`0c162e9`](https://github.com/felixmosh/bull-board/pull/1320)
- bump ip-address from 10.2.0 to 10.4.0 (#1323) (@dependabot[bot]) [`13777cc`](https://github.com/felixmosh/bull-board/pull/1323)
- bump hono from 4.12.31 to 4.12.34 (#1321) (@dependabot[bot]) [`cc1cf54`](https://github.com/felixmosh/bull-board/pull/1321)
- bump socket.io-parser from 4.2.6 to 4.2.7 (#1322) (@dependabot[bot]) [`9d4265b`](https://github.com/felixmosh/bull-board/pull/1322)
- bump fast-uri from 2.4.0 to 2.4.4 in /examples/with-fastify (#1317) (@dependabot[bot]) [`a2fa5a0`](https://github.com/felixmosh/bull-board/pull/1317)
- bump ts-jest from 29.4.11 to 29.4.12 (#1314) (@dependabot[bot]) [`9271ac4`](https://github.com/felixmosh/bull-board/pull/1314)
- bump brace-expansion in /examples/with-elysia (#1308) (@dependabot[bot]) [`0221456`](https://github.com/felixmosh/bull-board/pull/1308)
- bump brace-expansion in /examples/with-fastify (#1311) (@dependabot[bot]) [`2db4be9`](https://github.com/felixmosh/bull-board/pull/1311)
- bump brace-expansion in /examples/with-h3 (#1312) (@dependabot[bot]) [`62bd01b`](https://github.com/felixmosh/bull-board/pull/1312)
- bump brace-expansion in /examples/with-fastify-auth (#1310) (@dependabot[bot]) [`be48e48`](https://github.com/felixmosh/bull-board/pull/1310)

### Chores
- support ioredis v6 (#1309) (Vincent Le Quec) [`4e0fa10`](https://github.com/felixmosh/bull-board/pull/1309)

### [v8.5.0](https://github.com/felixmosh/bull-board/compare/v8.4.0...v8.5.0)

> 2026-07-31

### Features
- job latency histograms with wait, run and queue-age (#1295) (Aleksander Stós) [`fd1ed1f`](https://github.com/felixmosh/bull-board/pull/1295)
- show connected workers per queue (#1294) (Aleksander Stós) [`8580a64`](https://github.com/felixmosh/bull-board/pull/1294)

### Refactoring
- add jobSchedulerCount to each queue, instead of polling separtly, closes #1305 (Felix Mosheev) [`c0f4d90`](https://github.com/felixmosh/bull-board/commit/c0f4d901d6d2004bb659e190d1ab0884dc136307)

### [v8.4.0](https://github.com/felixmosh/bull-board/compare/v8.3.2...v8.4.0)

> 2026-07-29

### Features
- schedulers view with per-scheduler edit and removal (#1304) (Aleksander Stós) [`5c3df08`](https://github.com/felixmosh/bull-board/pull/1304)

### Bug Fixes
- test, fails due to past date. (Felix Mosheev) [`521e30a`](https://github.com/felixmosh/bull-board/commit/521e30a5d8b05c7b5babfce828cc8fbb57875dd0)

### Dependency Updates
- bump qs in /examples/with-express-csrf (#1303) (@dependabot[bot]) [`be13d25`](https://github.com/felixmosh/bull-board/pull/1303)
- bump hono from 4.12.25 to 4.12.27 in /examples/with-hono (#1298) (@dependabot[bot]) [`b6fcb51`](https://github.com/felixmosh/bull-board/pull/1298)

### [v8.3.2](https://github.com/felixmosh/bull-board/compare/v8.3.1...v8.3.2)

> 2026-07-28

### Bug Fixes
- comment on issues + prs on release (Felix Mosheev) [`15d8c70`](https://github.com/felixmosh/bull-board/commit/15d8c7019866d690ca391e298c4463b4254ac181)
- Long Flows cut off, probably due to css ordering, closes #1285 (Felix Mosheev) [`94be3f5`](https://github.com/felixmosh/bull-board/commit/94be3f58d2ddd9e7895e3b9c306745004bc2d482)

### Dependency Updates
- bump ws in /examples/with-nestjs-module (#1302) (@dependabot[bot]) [`b5e450f`](https://github.com/felixmosh/bull-board/pull/1302)
- bump body-parser in /examples/with-express (#1301) (@dependabot[bot]) [`835928e`](https://github.com/felixmosh/bull-board/pull/1301)
- bump fast-uri in /examples/with-fastify-visibility-guard (#1300) (@dependabot[bot]) [`d290906`](https://github.com/felixmosh/bull-board/pull/1300)
- bump tar from 7.5.16 to 7.5.22 in /examples/with-h3 (#1296) (@dependabot[bot]) [`7697438`](https://github.com/felixmosh/bull-board/pull/1296)
- bump brace-expansion in /examples/with-elysia (#1297) (@dependabot[bot]) [`3770fc6`](https://github.com/felixmosh/bull-board/pull/1297)

### [v8.3.1](https://github.com/felixmosh/bull-board/compare/v8.3.0...v8.3.1)

> 2026-07-28

### Features
- show completed vs failed split in the metrics history queue table (#1289) (Aleksander Stós) [`2910700`](https://github.com/felixmosh/bull-board/pull/1289)

### Bug Fixes
- update MSW to latest (Felix Mosheev) [`cc0016f`](https://github.com/felixmosh/bull-board/commit/cc0016ffb883c8f0a663f92a393075367af33deb)
- prevent from MatricsHeader jump when colappsing (Felix Mosheev) [`a0da385`](https://github.com/felixmosh/bull-board/commit/a0da3851eb3ff915b8de413a5ce630efc1f3b626)
- comment of release (Felix Mosheev) [`c5aae9b`](https://github.com/felixmosh/bull-board/commit/c5aae9bb3efdc932aef16ff748dbd9837056f6a9)
- remove job scheduler runs without destroying the schedule (#1284) (Aleksander Stós) [`ccdb784`](https://github.com/felixmosh/bull-board/pull/1284)

### Dependency Updates
- bump find-my-way (#1288) (@dependabot[bot]) [`8f4f405`](https://github.com/felixmosh/bull-board/pull/1288)
- bump @fastify/static from 10.1.0 to 10.1.2 (#1286) (@dependabot[bot]) [`296b204`](https://github.com/felixmosh/bull-board/pull/1286)

### [v8.3.0](https://github.com/felixmosh/bull-board/compare/v8.2.0...v8.3.0)

> 2026-07-23

### Features
- add pre-commit hook to format staged files (Felix Mosheev) [`6009d05`](https://github.com/felixmosh/bull-board/commit/6009d059cbc2041daab164cae15f22da606b9cae)
- add a release auto comment (Felix Mosheev) [`e88e747`](https://github.com/felixmosh/bull-board/commit/e88e747a7223b8cda9c86fac98d74e921896f1fd)
- show historical metrics in the demo, document @bull-board/metrics (#1283) (Aleksander Stós) [`b7d8e03`](https://github.com/felixmosh/bull-board/pull/1283)
- retry all failed jobs from the overview screen (#1278) (Aleksander Stós) [`088e801`](https://github.com/felixmosh/bull-board/pull/1278)
- retry all failed jobs from the overview screen (#1278) (Aleksander Stós) [`088e801`](https://github.com/felixmosh/bull-board/commit/088e8019ee36de7c90d4b62500e078a66ac32461)

### Bug Fixes
- make sure to run test:ui locally (Felix Mosheev) [`50f43ef`](https://github.com/felixmosh/bull-board/commit/50f43efe58896386ef05d9b5568786cccfb94788)
- restore mobile header logo contrast in light mode (#1282) (Aleksander Stós) [`b197c7e`](https://github.com/felixmosh/bull-board/pull/1282)

### Refactoring
- replace react-toastify with the base-ui toast (#1281) (Aleksander Stós) [`c3e8a87`](https://github.com/felixmosh/bull-board/pull/1281)
- share the queue test fixture and trim redundant comments (#1280) (Aleksander Stós) [`62eab99`](https://github.com/felixmosh/bull-board/pull/1280)
- replace react-toastify with the base-ui toast (#1281) (Aleksander Stós) [`c3e8a87`](https://github.com/felixmosh/bull-board/commit/c3e8a873b27ef330279822cf25a218dd2341e870)

### [v8.2.0](https://github.com/felixmosh/bull-board/compare/v8.1.2...v8.2.0)

> 2026-07-23

### Features
- bump deps on examples (Felix Mosheev) [`f144648`](https://github.com/felixmosh/bull-board/commit/f1446480ba2475856c23c345b6f4ce9cbffaeefb)
- update translations (Felix Mosheev) [`e0878d3`](https://github.com/felixmosh/bull-board/commit/e0878d397a05bca1e0526bb321d9c12c085ec21c)
- opt-in historical job metrics (beta) (#1256) (Aleksander Stós) [`4db9b79`](https://github.com/felixmosh/bull-board/pull/1256)
- per-queue job data schema for the add-job form (#1264) (Aleksander Stós) [`6a3e2fd`](https://github.com/felixmosh/bull-board/pull/1264)

### Bug Fixes
- declare bull queue libraries as optional peers (#1266) (Alexander Morozov) [`df7112d`](https://github.com/felixmosh/bull-board/pull/1266)

### Dependency Updates
- bump the npm_and_yarn group across 1 directory with 4 updates (#1275) (@dependabot[bot]) [`065c2de`](https://github.com/felixmosh/bull-board/pull/1275)
- bump brace-expansion (#1274) (@dependabot[bot]) [`8022129`](https://github.com/felixmosh/bull-board/pull/1274)
- bump oxlint from 1.72.0 to 1.73.0 (#1258) (@dependabot[bot]) [`164dd42`](https://github.com/felixmosh/bull-board/pull/1258)
- bump @rsbuild/core from 2.1.4 to 2.1.5 (#1259) (@dependabot[bot]) [`bbc855d`](https://github.com/felixmosh/bull-board/pull/1259)
- bump multer (#1257) (@dependabot[bot]) [`aae11b0`](https://github.com/felixmosh/bull-board/pull/1257)
- bump js-yaml (#1241) (@dependabot[bot]) [`b11e48d`](https://github.com/felixmosh/bull-board/pull/1241)

### Chores
- deps bump (Felix Mosheev) [`6c5ccdb`](https://github.com/felixmosh/bull-board/commit/6c5ccdb650c7108997cf4625b7b40dfd82d4387a)

### Other Changes
- Update Turkish translations in messages.json (#1271) (Berk Altıok) [`198cc19`](https://github.com/felixmosh/bull-board/pull/1271)
### [v8.1.2](https://github.com/felixmosh/bull-board/compare/v8.1.1...v8.1.2)

> 2026-07-06

### Features
- update yarn (Felix Mosheev) [`5e2f0c7`](https://github.com/felixmosh/bull-board/commit/5e2f0c79cfd382fcc76495e593874f5ea3736578)
- type-check i18n keys and enforce locale completeness in CI (#1255) (Aleksander Stós) [`2d2a7c6`](https://github.com/felixmosh/bull-board/pull/1255)

### Bug Fixes
- enable tsx type check at build, remove redandat typecheck script (Felix Mosheev) [`b235115`](https://github.com/felixmosh/bull-board/commit/b2351153b3eaffca6de5006132511ed67ad4c3e2)

### Dependency Updates
- bump @faker-js/faker from 9.9.0 to 10.5.0 (#1251) (@dependabot[bot]) [`bc33ef0`](https://github.com/felixmosh/bull-board/pull/1251)

### Chores
- deps bump (Felix Mosheev) [`3f19578`](https://github.com/felixmosh/bull-board/commit/3f19578474acae10e6196fc5d718726250c02d4f)

### [v8.1.1](https://github.com/felixmosh/bull-board/compare/v8.1.0...v8.1.1)

> 2026-07-06

### Features
- migrate queue/job data layer to React Query (#1247) (Aleksander Stós) [`7e317b3`](https://github.com/felixmosh/bull-board/pull/1247)

### Bug Fixes
- add missing queue.info messages (Felix Mosheev) [`ec64657`](https://github.com/felixmosh/bull-board/commit/ec646572329be96b563269b011583aaa14e4b5e0)

### Chores
- remove dead tooling files and add CONTRIBUTING guide (#1250) (Aleksander Stós) [`5e6f3f2`](https://github.com/felixmosh/bull-board/pull/1250)

### Documentation
- harden recipes and fix queue-adapter option docs (#1253) (Aleksander Stós) [`7029fce`](https://github.com/felixmosh/bull-board/pull/1253)
- refresh README screenshots to current UI (#1249) (Aleksander Stós) [`6db0ed2`](https://github.com/felixmosh/bull-board/pull/1249)
- add auto-login guidance for token-based frontends (#1248) (Aleksander Stós) [`aa18dfd`](https://github.com/felixmosh/bull-board/pull/1248)

### [v8.1.0](https://github.com/felixmosh/bull-board/compare/v8.0.2...v8.1.0)

> 2026-07-02

### Features
- transalte locales (Felix Mosheev) [`53efcf2`](https://github.com/felixmosh/bull-board/commit/53efcf20bdd8c04f30d8be9b18d3eb1d2365bcfd)
- add grouped queue overview (#1245) (Aleksander Stós) [`e89b303`](https://github.com/felixmosh/bull-board/pull/1245)
- add collapsible sidebar and search hotkey (#1244) (Aleksander Stós) [`bb7788c`](https://github.com/felixmosh/bull-board/pull/1244)
- add queue default job options and info panel (#1243) (Aleksander Stós) [`7db0d3f`](https://github.com/felixmosh/bull-board/pull/1243)

### Bug Fixes
- support queues with the same name but different prefix (#1246) (Aleksander Stós) [`f9ee91a`](https://github.com/felixmosh/bull-board/pull/1246)

### Dependency Updates
- bump js-yaml in the npm_and_yarn group across 1 directory (#1240) (@dependabot[bot]) [`6b917d0`](https://github.com/felixmosh/bull-board/pull/1240)

### Chores
- translate locales (Felix Mosheev) [`5698aab`](https://github.com/felixmosh/bull-board/commit/5698aabc35792fdb1e330f12bec1ed281e63ddd1)
- update job options schemas (Felix Mosheev) [`754baee`](https://github.com/felixmosh/bull-board/commit/754baee82293559e65c40c20bc364b6530d37391)

### Refactoring
- split settings modal into collapsible sections (#1242) (Aleksander Stós) [`4321e93`](https://github.com/felixmosh/bull-board/pull/1242)

### [v8.0.2](https://github.com/felixmosh/bull-board/compare/v8.0.1...v8.0.2)

> 2026-06-30

### Bug Fixes
- improve autoscroll behavior in JobLogs component (#1239) (@alex) [`f614f54`](https://github.com/felixmosh/bull-board/pull/1239)
- wrap long values in CollapsibleJSON to prevent overflow (#1231) (Sven) [`93557fe`](https://github.com/felixmosh/bull-board/pull/1231)

### Dependency Updates
- bump @codemirror/lint from 6.9.6 to 6.9.7 (#1234) (@dependabot[bot]) [`0e8bae9`](https://github.com/felixmosh/bull-board/pull/1234)
- bump axios from 1.17.0 to 1.18.0 (#1227) (@dependabot[bot]) [`e175100`](https://github.com/felixmosh/bull-board/pull/1227)
- bump @rsbuild/core from 2.0.11 to 2.0.15 (#1226) (@dependabot[bot]) [`0e426e9`](https://github.com/felixmosh/bull-board/pull/1226)

### Chores
- update deps (Felix Mosheev) [`e1a8cd8`](https://github.com/felixmosh/bull-board/commit/e1a8cd8b4ee7ce47c91f2a02107342c50853d259)
- enforce formatting and linting in CI, unify example formatting (#1225) (Aleksander Stós) [`8dcd589`](https://github.com/felixmosh/bull-board/pull/1225)

### [v8.0.1](https://github.com/felixmosh/bull-board/compare/v8.0.0...v8.0.1)

> 2026-06-18

### Features
- add download stats badges to package list in README.md (Felix Mosheev) [`b47565d`](https://github.com/felixmosh/bull-board/commit/b47565da731c116bd665d972e7a461abee60cbea)
- add Next.js & Vercel examples, docs, and regression test (#1224) (Aleksander Stós) [`7f3885c`](https://github.com/felixmosh/bull-board/pull/1224)
- add Next.js & Vercel examples, docs, and regression test (#1224) (Aleksander Stós) [`7f3885c`](https://github.com/felixmosh/bull-board/commit/7f3885c904ee9c4cdd0b679b1d16efd3ec03b88d)

### Dependency Updates
- bump the npm_and_yarn group across 1 directory with 2 updates (#1222) (@dependabot[bot]) [`a1ec0d3`](https://github.com/felixmosh/bull-board/pull/1222)
- bump the npm_and_yarn group across 9 directories with 5 updates (#1223) (@dependabot[bot]) [`95f3141`](https://github.com/felixmosh/bull-board/pull/1223)
- bump date-fns from 3.6.0 to 4.4.0 (#1211) (@dependabot[bot]) [`12de4da`](https://github.com/felixmosh/bull-board/pull/1211)

### Chores
- reformat code (Felix Mosheev) [`565874c`](https://github.com/felixmosh/bull-board/commit/565874cfa22eee2b0f2225354ee887c228c6312a)

### Documentation
- remove redundant arrow glyph from demo links (#1220) (Aleksander Stós) [`0735198`](https://github.com/felixmosh/bull-board/pull/1220)

## [v8.0.0](https://github.com/felixmosh/bull-board/compare/v7.2.1...v8.0.0)

> 2026-06-11

### Features
- update docs with queue adapters (Felix Mosheev) [`d1354a6`](https://github.com/felixmosh/bull-board/commit/d1354a6f6361dcc228624ee760b8f3de2af0b527)
- cleanup README.md (Felix Mosheev) [`14edee1`](https://github.com/felixmosh/bull-board/commit/14edee1b387acce9b50fb7695c88543540743fea)
- Add Docs & Demo site (#1217) (Felix Mosheev) [`37fbf0c`](https://github.com/felixmosh/bull-board/pull/1217)
- add German (de-DE) locale (#1215) (@.mike.) [`c049d4e`](https://github.com/felixmosh/bull-board/pull/1215)

### Chores
- remove date-fns localization, use Intl api, update date-fns to latest (Felix Mosheev) [`38ce164`](https://github.com/felixmosh/bull-board/commit/38ce164dee23e96dd3ea89917b30f321014e04d6)

### Documentation
- document uiConfig.showMetrics option (#1216) (TomKALBE) [`660ff28`](https://github.com/felixmosh/bull-board/pull/1216)

### [v7.2.1](https://github.com/felixmosh/bull-board/compare/v7.2.0...v7.2.1)

> 2026-06-07

### Features
- replace radix-ui with base-ui/react (Felix Mosheev) [`7b6297e`](https://github.com/felixmosh/bull-board/commit/7b6297eaab58bb5b2025ffcf3dd4de384e53cf28)

### Dependency Updates
- bump the npm_and_yarn group across 4 directories with 3 updates (#1210) (@dependabot[bot]) [`f1c14f2`](https://github.com/felixmosh/bull-board/pull/1210)

### Chores
- update yarn version (Felix Mosheev) [`d6d96c5`](https://github.com/felixmosh/bull-board/commit/d6d96c5da58f341740a5f1fbaacf3cf7361abeef)
- Bump deps (Felix Mosheev) [`6f34d1a`](https://github.com/felixmosh/bull-board/commit/6f34d1ab244a71204daf675b075cfcc58a1d7a54)

### [v7.2.0](https://github.com/felixmosh/bull-board/compare/v7.1.5...v7.2.0)

> 2026-06-07

### Features
- translate Metrics (Felix Mosheev) [`b739b57`](https://github.com/felixmosh/bull-board/commit/b739b570a08c833ad4591994286df0022eb0ebaa)
- update auto-changelog version (Felix Mosheev) [`2e1147c`](https://github.com/felixmosh/bull-board/commit/2e1147cfb3a30d203bd474cc00ff001fd6a4034d)

### Bug Fixes
- update package links and badges (Felix Mosheev) [`e36c80c`](https://github.com/felixmosh/bull-board/commit/e36c80cb609550462d6af2717398ef16c3fe7cd6)

### Dependency Updates
- bump hono in the npm_and_yarn group across 1 directory (#1209) (@dependabot[bot]) [`827f5d0`](https://github.com/felixmosh/bull-board/pull/1209)
- bump @hapi/content (#1206) (@dependabot[bot]) [`1ef56e4`](https://github.com/felixmosh/bull-board/pull/1206)
- bump the npm_and_yarn group across 1 directory with 1 update (#1205) (@dependabot[bot]) [`5e7ce10`](https://github.com/felixmosh/bull-board/pull/1205)
- bump qs in the npm_and_yarn group across 1 directory (#1204) (@dependabot[bot]) [`7f86d28`](https://github.com/felixmosh/bull-board/pull/1204)
- bump qs (#1203) (@dependabot[bot]) [`e799f32`](https://github.com/felixmosh/bull-board/pull/1203)
- bump js-cookie in the npm_and_yarn group across 1 directory (#1202) (@dependabot[bot]) [`778823d`](https://github.com/felixmosh/bull-board/pull/1202)
- bump the npm_and_yarn group across 3 directories with 4 updates (#1201) (@dependabot[bot]) [`1e9c0a5`](https://github.com/felixmosh/bull-board/pull/1201)

### Other Changes
- Add per-queue throughput metrics (#1208) (TomKALBE) [`cf550df`](https://github.com/felixmosh/bull-board/pull/1208)
### [v7.1.5](https://github.com/felixmosh/bull-board/compare/v7.1.4...v7.1.5)

> 2026-05-14

### Bug Fixes
- fetch all commits in release workflow (Felix Mosheev) [`4cfcf35`](https://github.com/felixmosh/bull-board/commit/4cfcf35914b01971bd0d9c1cb004728944e50248)

### [v7.1.4](https://github.com/felixmosh/bull-board/compare/v7.1.3...v7.1.4)

> 2026-05-14

### Bug Fixes
- urls in changelog are broken (Felix Mosheev) [`f851ddd`](https://github.com/felixmosh/bull-board/commit/f851ddde13e17d01c01868892e89b47f5d31b635)
- use changelogithub for publishing to GitHub (Felix Mosheev) [`f3c98a3`](https://github.com/felixmosh/bull-board/commit/f3c98a38f40a17342d0070387d344edd602a5f45)

### [v7.1.3](https://github.com/felixmosh/bull-board/compare/v7.1.2...v7.1.3)

> 2026-05-14

### Bug Fixes
- release workflow (Felix Mosheev) [`fe2177e`](https://github.com/felixmosh/bull-board/commit/fe2177eae18a3d4e0ba5faa884cb823f715326ea)

### [v7.1.2](https://github.com/felixmosh/bull-board/compare/v7.1.1...v7.1.2)

> 2026-05-14

### Bug Fixes
- publish to npm (Felix Mosheev) [`20b9aef`](https://github.com/felixmosh/bull-board/commit/20b9aef84d13840dac86e87de859880f1e285233)

### [v7.1.1](https://github.com/felixmosh/bull-board/compare/v7.1.0...v7.1.1)

> 2026-05-14

### Bug Fixes
- release flow (Felix Mosheev) [`a22aef0`](https://github.com/felixmosh/bull-board/commit/a22aef0b89a306493df83ac879bd52c809e41ddd)

### [v7.1.0](https://github.com/felixmosh/bull-board/compare/v7.0.0...v7.1.0)

> 2026-05-14

### Features
- add semantic release changelog (Felix Mosheev) [`81562dd`](https://github.com/felixmosh/bull-board/commit/81562ddd3fa0a23f1dbe34f652839b508bbbbcf0)

### Bug Fixes
- Fix group nesting (#1197) (@mwalkersigma) [`bcc80ae`](https://github.com/felixmosh/bull-board/pull/1197)

### Dependency Updates
- bump @hapi/hapi from 21.4.8 to 21.4.9 (#1193) (@dependabot[bot]) [`8a07011`](https://github.com/felixmosh/bull-board/pull/1193)
- bump prettier from 3.8.2 to 3.8.3 (#1191) (@dependabot[bot]) [`f8d45fb`](https://github.com/felixmosh/bull-board/pull/1191)
- bump @fastify/static from 9.1.1 to 9.1.3 (#1189) (@dependabot[bot]) [`137f8d9`](https://github.com/felixmosh/bull-board/pull/1189)
- bump hono (#1188) (@dependabot[bot]) [`a9f6e51`](https://github.com/felixmosh/bull-board/pull/1188)
- bump the npm_and_yarn group across 3 directories with 2 updates (#1187) (@dependabot[bot]) [`6639787`](https://github.com/felixmosh/bull-board/pull/1187)
- bump the npm_and_yarn group across 2 directories with 1 update (#1186) (@dependabot[bot]) [`885349e`](https://github.com/felixmosh/bull-board/pull/1186)
- bump fast-uri in the npm_and_yarn group across 1 directory (#1185) (@dependabot[bot]) [`e9ca6f9`](https://github.com/felixmosh/bull-board/pull/1185)
- bump the npm_and_yarn group across 4 directories with 2 updates (#1183) (@dependabot[bot]) [`6b729ff`](https://github.com/felixmosh/bull-board/pull/1183)
- bump the npm_and_yarn group across 1 directory with 2 updates (#1182) (@dependabot[bot]) [`a35fd42`](https://github.com/felixmosh/bull-board/pull/1182)
- bump ip-address (#1181) (@dependabot[bot]) [`1cfbff2`](https://github.com/felixmosh/bull-board/pull/1181)
- bump uuid (#1179) (@dependabot[bot]) [`baef96e`](https://github.com/felixmosh/bull-board/pull/1179)
- bump nanoid from 5.1.7 to 5.1.11 (#1177) (@dependabot[bot]) [`78e3f10`](https://github.com/felixmosh/bull-board/pull/1177)
- bump the npm_and_yarn group across 2 directories with 1 update (#1176) (@dependabot[bot]) [`1b103d9`](https://github.com/felixmosh/bull-board/pull/1176)
- bump release-it from 20.0.0 to 20.0.1 (#1175) (@dependabot[bot]) [`21e26ca`](https://github.com/felixmosh/bull-board/pull/1175)
- bump hono from 4.12.14 to 4.12.15 (#1174) (@dependabot[bot]) [`312a1df`](https://github.com/felixmosh/bull-board/pull/1174)
- bump i18next-http-backend (#1170) (@dependabot[bot]) [`16c8288`](https://github.com/felixmosh/bull-board/pull/1170)
- bump axios from 1.15.0 to 1.15.1 (#1167) (@dependabot[bot]) [`0bd0409`](https://github.com/felixmosh/bull-board/pull/1167)
- bump release-it from 19.2.4 to 20.0.0 (#1166) (@dependabot[bot]) [`4b3a4b2`](https://github.com/felixmosh/bull-board/pull/1166)
- bump @fastify/static (#1163) (@dependabot[bot]) [`7e33ab1`](https://github.com/felixmosh/bull-board/pull/1163)
- bump @fastify/static (#1162) (@dependabot[bot]) [`1f44d3c`](https://github.com/felixmosh/bull-board/pull/1162)
- bump the npm_and_yarn group across 2 directories with 1 update (#1161) (@dependabot[bot]) [`3eb1b5b`](https://github.com/felixmosh/bull-board/pull/1161)
- bump hono in the npm_and_yarn group across 1 directory (#1160) (@dependabot[bot]) [`fb50fe6`](https://github.com/felixmosh/bull-board/pull/1160)
- bump fastify (#1159) (@dependabot[bot]) [`e1dab76`](https://github.com/felixmosh/bull-board/pull/1159)
- bump the npm_and_yarn group across 2 directories with 1 update (#1158) (@dependabot[bot]) [`48c92a7`](https://github.com/felixmosh/bull-board/pull/1158)

### Chores
- rollback release-it to support workspaces plugin (Felix Mosheev) [`03d93b8`](https://github.com/felixmosh/bull-board/commit/03d93b858218c608220bd886efc10e22888b89b3)
- update yarn version (Felix Mosheev) [`aadc01e`](https://github.com/felixmosh/bull-board/commit/aadc01eb20b6be204252db9811bdeadda8bb6e3b)

### Other Changes
- Implement support for BullMQ Pro (#1195) (Igor Savin) [`ba34c8a`](https://github.com/felixmosh/bull-board/pull/1195)
- Fix group nesting (#1197) (@mwalkersigma) [`bcc80ae`](https://github.com/felixmosh/bull-board/pull/1197)
## [v7.0.0](https://github.com/felixmosh/bull-board/compare/v6.21.3...v7.0.0)

> 2026-04-14

### Bug Fixes
- add support for prefix and basePath, closes #1153 (Felix Mosheev) [`a6d424d`](https://github.com/felixmosh/bull-board/commit/a6d424d3e6ad4cf46148a70ac9f481c32b6fe5d3)

### Dependency Updates
- bump follow-redirects (#1156) (@dependabot[bot]) [`b94837b`](https://github.com/felixmosh/bull-board/pull/1156)

### [v6.21.3](https://github.com/felixmosh/bull-board/compare/v6.21.2...v6.21.3)

> 2026-04-14

### Bug Fixes
- allow jobFlow handler on read-only queues (#1155) (@childish-sambino) [`72ae8ae`](https://github.com/felixmosh/bull-board/pull/1155)
- allow jobFlow handler on read-only queues (#1155) (@childish-sambino) [`72ae8ae`](https://github.com/felixmosh/bull-board/commit/72ae8ae15ee7be13fb6d0fb3c8ef3abe4a90d104)

### [v6.21.2](https://github.com/felixmosh/bull-board/compare/v6.21.1...v6.21.2)

> 2026-04-13

### Features
- bump deps, closes #1147 (Felix Mosheev) [`01079ca`](https://github.com/felixmosh/bull-board/commit/01079ca5f72d59c01fcd491dc803a88afa02dcc9)

### Bug Fixes
- elysia example, closes #1124, #1153 (Felix Mosheev) [`e2436fb`](https://github.com/felixmosh/bull-board/commit/e2436fbbe28dcc486073ffc476e76b409ef61754)

### Dependency Updates
- bump @rsbuild/plugin-type-check from 1.3.3 to 1.3.4 (#1152) (@dependabot[bot]) [`acc6cce`](https://github.com/felixmosh/bull-board/pull/1152)

### [v6.21.1](https://github.com/felixmosh/bull-board/compare/v6.21.0...v6.21.1)

> 2026-04-12

### Features
- add textColor and fontSize options to environment badge (#1143) (Thohirah Husaini) [`7b7c89f`](https://github.com/felixmosh/bull-board/pull/1143)
- enhance overflow handling of tab content, closes #1144 (Felix Mosheev) [`38b8d78`](https://github.com/felixmosh/bull-board/commit/38b8d786e441d9d105cc049e6989403a0cf3390c)

### Dependency Updates
- bump basic-ftp in the npm_and_yarn group across 1 directory (#1149) (@dependabot[bot]) [`d7c40b1`](https://github.com/felixmosh/bull-board/pull/1149)
- bump axios in the npm_and_yarn group across 1 directory (#1148) (@dependabot[bot]) [`08a3dcf`](https://github.com/felixmosh/bull-board/pull/1148)
- bump basic-ftp in the npm_and_yarn group across 1 directory (#1145) (@dependabot[bot]) [`33aa8a7`](https://github.com/felixmosh/bull-board/pull/1145)
- bump lodash (#1146) (@dependabot[bot]) [`eeb90e2`](https://github.com/felixmosh/bull-board/pull/1146)
- bump the npm_and_yarn group across 2 directories with 2 updates (#1142) (@dependabot[bot]) [`3427763`](https://github.com/felixmosh/bull-board/pull/1142)
- bump @nestjs/common from 11.1.13 to 11.1.18 (#1138) (@dependabot[bot]) [`8c644c2`](https://github.com/felixmosh/bull-board/pull/1138)

### [v6.21.0](https://github.com/felixmosh/bull-board/compare/v6.20.7...v6.21.0)

> 2026-04-08

### Bug Fixes
- make dependabot ignore /examples folder (Felix Mosheev) [`4e0e8ce`](https://github.com/felixmosh/bull-board/commit/4e0e8ce2520ac858d7cde455c092e3d5ef4010a2)

### Dependency Updates
- bump the npm_and_yarn group across 1 directory with 2 updates (#1140) (@dependabot[bot]) [`4702231`](https://github.com/felixmosh/bull-board/pull/1140)
- bump @codemirror/view from 6.39.13 to 6.41.0 (#1136) (@dependabot[bot]) [`f317f59`](https://github.com/felixmosh/bull-board/pull/1136)
- bump the npm_and_yarn group across 1 directory with 1 update (#1133) (@dependabot[bot]) [`fd49b4a`](https://github.com/felixmosh/bull-board/pull/1133)

### Other Changes
- Bump yarn.lock (Felix Mosheev) [`56a1938`](https://github.com/felixmosh/bull-board/commit/56a1938019168dc6f87cd306338df9767050f5cd)
- Revert "chore(deps-dev): bump @codemirror/view from 6.39.13 to 6.41.0 (#1136)" (Felix Mosheev) [`41c8def`](https://github.com/felixmosh/bull-board/commit/41c8defadc75a96445914629d075231f930287f3)
- Add pause or resume button to the queue card (#1125) (Rachel Cherry) [`0a316c4`](https://github.com/felixmosh/bull-board/pull/1125)
### [v6.20.7](https://github.com/felixmosh/bull-board/compare/v6.20.6...v6.20.7)

> 2026-04-07

### Features
- sidebar visual hierarchy, unified status tabs, and UI polish (#1112) (Aleksander Stós) [`eed5f1f`](https://github.com/felixmosh/bull-board/pull/1112)

### Bug Fixes
- change colors (Felix Mosheev) [`59ef830`](https://github.com/felixmosh/bull-board/commit/59ef830dd096acdf41fc6c211d0550431d7ef83a)

### Dependency Updates
- bump the npm_and_yarn group across 2 directories with 1 update (#1132) (@dependabot[bot]) [`5eda5e5`](https://github.com/felixmosh/bull-board/pull/1132)
- bump the npm_and_yarn group across 2 directories with 1 update (#1131) (@dependabot[bot]) [`dd9ed3a`](https://github.com/felixmosh/bull-board/pull/1131)
- bump the npm_and_yarn group across 4 directories with 2 updates (#1130) (@dependabot[bot]) [`abe78fb`](https://github.com/felixmosh/bull-board/pull/1130)
- bump path-to-regexp (#1129) (@dependabot[bot]) [`e55bf0f`](https://github.com/felixmosh/bull-board/pull/1129)
- bump the npm_and_yarn group across 2 directories with 1 update (#1127) (@dependabot[bot]) [`59cd2e7`](https://github.com/felixmosh/bull-board/pull/1127)
- bump the npm_and_yarn group across 14 directories with 2 updates (#1126) (@dependabot[bot]) [`7673845`](https://github.com/felixmosh/bull-board/pull/1126)
- bump qs (#1121) (@dependabot[bot]) [`f729e03`](https://github.com/felixmosh/bull-board/pull/1121)
- bump the npm_and_yarn group across 8 directories with 3 updates (#1120) (@dependabot[bot]) [`a75b2e5`](https://github.com/felixmosh/bull-board/pull/1120)
- bump the npm_and_yarn group across 3 directories with 2 updates (#1119) (@dependabot[bot]) [`6b21d0e`](https://github.com/felixmosh/bull-board/pull/1119)
- bump the npm_and_yarn group across 9 directories with 2 updates (#1117) (@dependabot[bot]) [`d8bfd08`](https://github.com/felixmosh/bull-board/pull/1117)
- bump flatted (#1114) (@dependabot[bot]) [`4741189`](https://github.com/felixmosh/bull-board/pull/1114)
- bump the npm_and_yarn group across 2 directories with 1 update (#1113) (@dependabot[bot]) [`886ac83`](https://github.com/felixmosh/bull-board/pull/1113)

### Chores
- update yarn.lock (Felix Mosheev) [`477544f`](https://github.com/felixmosh/bull-board/commit/477544fdf6292c7dc0d6987159ec342eb14bcb1f)

### [v6.20.6](https://github.com/felixmosh/bull-board/compare/v6.20.5...v6.20.6)

> 2026-03-19

### Features
- show paused indicator on queue cards in overview page, closes #1092 (#1110) (Aleksander Stós) [`ccfcc6a`](https://github.com/felixmosh/bull-board/pull/1110)
- show paused indicator on queue cards in overview page, closes #1092 (#1110) (Aleksander Stós) [`ccfcc6a`](https://github.com/felixmosh/bull-board/commit/ccfcc6a601b4cfc8b057d85c1e77d1598466627e)

### Dependency Updates
- bump the npm_and_yarn group across 4 directories with 3 updates (#1109) (@dependabot[bot]) [`cbdec07`](https://github.com/felixmosh/bull-board/pull/1109)
- bump the npm_and_yarn group across 8 directories with 3 updates (#1104) (@dependabot[bot]) [`480ee31`](https://github.com/felixmosh/bull-board/pull/1104)

### [v6.20.5](https://github.com/felixmosh/bull-board/compare/v6.20.4...v6.20.5)

> 2026-03-11

### Bug Fixes
- remove usage of jobProgress type, closes #1096 (Felix Mosheev) [`3836494`](https://github.com/felixmosh/bull-board/commit/38364943dd7507cea2c540924aeeded1a1cd470e)

### Other Changes
- update lock (Felix Mosheev) [`b713b55`](https://github.com/felixmosh/bull-board/commit/b713b556b3341dd4ba7ddee687a40e987bfac01a)
### [v6.20.4](https://github.com/felixmosh/bull-board/compare/v6.20.3...v6.20.4)

> 2026-03-11

### Bug Fixes
- allow mobile dropdowns scroll to support long lists, closes #1102 (Felix Mosheev) [`82972ec`](https://github.com/felixmosh/bull-board/commit/82972ecdd45e653beeb82a9f74fba55bd249b541)

### Dependency Updates
- bump the npm_and_yarn group across 6 directories with 1 update (#1095) (@dependabot[bot]) [`4791aa9`](https://github.com/felixmosh/bull-board/pull/1095)
- bump the npm_and_yarn group across 4 directories with 2 updates (#1094) (@dependabot[bot]) [`488b673`](https://github.com/felixmosh/bull-board/pull/1094)
- bump the npm_and_yarn group across 4 directories with 4 updates (#1093) (@dependabot[bot]) [`ebcfc38`](https://github.com/felixmosh/bull-board/pull/1093)
- bump the npm_and_yarn group across 2 directories with 2 updates (#1090) (@dependabot[bot]) [`4e9e7b4`](https://github.com/felixmosh/bull-board/pull/1090)

### [v6.20.3](https://github.com/felixmosh/bull-board/compare/v6.20.2...v6.20.3)

> 2026-02-25

### Bug Fixes
- remove hard dependency on bullmq, closes #1088 (Felix Mosheev) [`de57a71`](https://github.com/felixmosh/bull-board/commit/de57a71bbd305db0f08242a4fdc61d1f44aef6ec)

### Dependency Updates
- bump the npm_and_yarn group across 3 directories with 1 update (#1087) (@dependabot[bot]) [`3323a92`](https://github.com/felixmosh/bull-board/pull/1087)
- bump bn.js (#1082) (@dependabot[bot]) [`9839aea`](https://github.com/felixmosh/bull-board/pull/1082)

### [v6.20.2](https://github.com/felixmosh/bull-board/compare/v6.20.1...v6.20.2)

> 2026-02-24

### Bug Fixes
- node can be undefined, simplifyNode crushes on that. (Felix Mosheev) [`84ea155`](https://github.com/felixmosh/bull-board/commit/84ea155db2edf289b55c891f8127317b14f6ecd7)

### Other Changes
- bump lock (Felix Mosheev) [`4e2fe52`](https://github.com/felixmosh/bull-board/commit/4e2fe525b3e0b8796961b2cc1773ee0f95fc593f)
### [v6.20.1](https://github.com/felixmosh/bull-board/compare/v6.20.0...v6.20.1)

> 2026-02-24

### Bug Fixes
- build should use new version in the UI, so it should be after bump (Felix Mosheev) [`bf8be28`](https://github.com/felixmosh/bull-board/commit/bf8be28518bd6594efb7e58ed19068deebd98094)

### Dependency Updates
- bump the npm_and_yarn group across 6 directories with 1 update (#1081) (@dependabot[bot]) [`4ac7129`](https://github.com/felixmosh/bull-board/pull/1081)

### Chores
- update lock (Felix Mosheev) [`2b1f620`](https://github.com/felixmosh/bull-board/commit/2b1f620af1c0fb6eddda20cd88236a2af197a8b9)

### [v6.20.0](https://github.com/felixmosh/bull-board/compare/v6.19.0...v6.20.0)

> 2026-02-24

### Features
- implement job flow tree visualization (#1065) (Ibrahim Mohammed) [`9279e7e`](https://github.com/felixmosh/bull-board/pull/1065)

### Bug Fixes
- remove i18next console output (Felix Mosheev) [`c3e9305`](https://github.com/felixmosh/bull-board/commit/c3e9305d6aea65d9bf87346393991593768912d5)

### Dependency Updates
- bump bn.js (#1079) (@dependabot[bot]) [`c0c2a80`](https://github.com/felixmosh/bull-board/pull/1079)
- bump ajv (#1078) (@dependabot[bot]) [`0aa4f07`](https://github.com/felixmosh/bull-board/pull/1078)
- bump the npm_and_yarn group across 2 directories with 1 update (#1077) (@dependabot[bot]) [`c644bd5`](https://github.com/felixmosh/bull-board/pull/1077)

### Other Changes
- update flow queue (Felix Mosheev) [`4d26e34`](https://github.com/felixmosh/bull-board/commit/4d26e3451baa11a239568082ebfb3bc0888427cc)
### [v6.19.0](https://github.com/felixmosh/bull-board/compare/v6.18.3...v6.19.0)

> 2026-02-19

### Features
- add Progress tab to job details (#1072) (Ramiro Sánchez) [`a5b0556`](https://github.com/felixmosh/bull-board/pull/1072)

### Dependency Updates
- bump the npm_and_yarn group across 11 directories with 8 updates (#1076) (@dependabot[bot]) [`4857437`](https://github.com/felixmosh/bull-board/pull/1076)

### [v6.18.3](https://github.com/felixmosh/bull-board/compare/v6.18.2...v6.18.3)

> 2026-02-19

### Bug Fixes
- change release commands order (Felix Mosheev) [`18ae59d`](https://github.com/felixmosh/bull-board/commit/18ae59d43f0f5fb4a2116a320a4652b201c62f82)
- resolve job retry state server-side, closes #1071 (#1075) (Aleksander Stós) [`87b5256`](https://github.com/felixmosh/bull-board/pull/1075)
- resolve job retry state server-side, closes #1071 (#1075) (Aleksander Stós) [`87b5256`](https://github.com/felixmosh/bull-board/commit/87b52560dd1439b1960c209950313abd1f66d4b1)

### [v6.18.2](https://github.com/felixmosh/bull-board/compare/v6.18.1...v6.18.2)

> 2026-02-14

### Bug Fixes
- not all bullmq versions supports it, closes #1074 (Felix Mosheev) [`84827b8`](https://github.com/felixmosh/bull-board/commit/84827b8a7aee7dcb68d3567a2f5d2395f55f52cd)

### [v6.18.1](https://github.com/felixmosh/bull-board/compare/v6.18.0...v6.18.1)

> 2026-02-14

### Features
- add env badge ui config, closes #1073 (Felix Mosheev) [`a292e11`](https://github.com/felixmosh/bull-board/commit/a292e118bf5b3754c2fffb66e7c6532c029222bc)

### [v6.18.0](https://github.com/felixmosh/bull-board/compare/v6.17.0...v6.18.0)

> 2026-02-12

### Features
- improve mobile design (Felix Mosheev) [`2725a18`](https://github.com/felixmosh/bull-board/commit/2725a18bae185c4fdb7f0ad95534ea6dbf9291bd)

### Bug Fixes
- translate missing Timeline key (Felix Mosheev) [`6a5bcc3`](https://github.com/felixmosh/bull-board/commit/6a5bcc30b01213a471b40d047c0258d4a4a94a67)

### Chores
- bump deps (Felix Mosheev) [`53b4a74`](https://github.com/felixmosh/bull-board/commit/53b4a7423cac1e5ee7adf3c70e2893a19613031c)

### Other Changes
- FEAT: Mobile ready layout (#990) (Iván Yepes) [`76ae9b7`](https://github.com/felixmosh/bull-board/pull/990)
### [v6.17.0](https://github.com/felixmosh/bull-board/compare/v6.16.4...v6.17.0)

> 2026-02-08

### Features
- add global concurrency support for BullMQ queues (#1069) (Aleksander Stós) [`0cece20`](https://github.com/felixmosh/bull-board/pull/1069)
- add global concurrency support for BullMQ queues (#1069) (Aleksander Stós) [`0cece20`](https://github.com/felixmosh/bull-board/commit/0cece20d41253a095472b5cc03eea1e01f5ec1f2)

### Bug Fixes
- improve styles, (Felix Mosheev) [`57c8528`](https://github.com/felixmosh/bull-board/commit/57c8528cac858c994591c3ecbd21bcd408c98448)
- type (Felix Mosheev) [`0e0bda5`](https://github.com/felixmosh/bull-board/commit/0e0bda53e49c77584172c621eea69233092f0d14)

### Dependency Updates
- bump the npm_and_yarn group across 9 directories with 4 updates (#1067) (@dependabot[bot]) [`9ccf508`](https://github.com/felixmosh/bull-board/pull/1067)
- bump the npm_and_yarn group across 16 directories with 2 updates (#1064) (@dependabot[bot]) [`14dbab9`](https://github.com/felixmosh/bull-board/pull/1064)
- bump the npm_and_yarn group across 3 directories with 1 update (#1062) (@dependabot[bot]) [`4d5d001`](https://github.com/felixmosh/bull-board/pull/1062)

### Other Changes
- handle collapsible json for data and options (#1025) (@scottrepreneur) [`4abcbc7`](https://github.com/felixmosh/bull-board/pull/1025)
### [v6.16.4](https://github.com/felixmosh/bull-board/compare/v6.16.3...v6.16.4)

> 2026-01-22

### Dependency Updates
- bump the npm_and_yarn group across 6 directories with 1 update (#1060) (@dependabot[bot]) [`93ba8a4`](https://github.com/felixmosh/bull-board/pull/1060)
- bump the npm_and_yarn group across 2 directories with 1 update (#1058) (@dependabot[bot]) [`755053c`](https://github.com/felixmosh/bull-board/pull/1058)
- bump the npm_and_yarn group across 2 directories with 1 update (#1057) (@dependabot[bot]) [`b7edc6d`](https://github.com/felixmosh/bull-board/pull/1057)

### [v6.16.3](https://github.com/felixmosh/bull-board/compare/v6.16.2...v6.16.3)

> 2026-01-11

### Features
- block redisStats api access when uiConfig.hideRedisDetails = true (Felix Mosheev) [`9f02b17`](https://github.com/felixmosh/bull-board/commit/9f02b178c2614ca70d687625a4b76537224c947b)
- add option to hide Redis Details button (#1056) (@rahulrm33) [`b6be1ba`](https://github.com/felixmosh/bull-board/pull/1056)
- add option to hide Redis Details button (#1056) (@rahulrm33) [`b6be1ba`](https://github.com/felixmosh/bull-board/commit/b6be1ba2eb997d0621c4410c808954c1616ead92)

### Dependency Updates
- bump the npm_and_yarn group across 4 directories with 1 update (#1053) (@dependabot[bot]) [`92f4404`](https://github.com/felixmosh/bull-board/pull/1053)

### [v6.16.2](https://github.com/felixmosh/bull-board/compare/v6.16.1...v6.16.2)

> 2025-12-28

### Bug Fixes
- add missing index.ts entry point (#1051) (Ahmed hanzala) [`598d39e`](https://github.com/felixmosh/bull-board/pull/1051)

### [v6.16.1](https://github.com/felixmosh/bull-board/compare/v6.16.0...v6.16.1)

> 2025-12-25

### Refactoring
- implement routes object paradigm for Bun adapter (#1050) (Ahmed hanzala) [`c3b8d95`](https://github.com/felixmosh/bull-board/pull/1050)

### Other Changes
- Revert "feat: add Bun server adapter support (#1049)" (Felix Mosheev) [`eb13a20`](https://github.com/felixmosh/bull-board/commit/eb13a200a41dc59fa37eb8783f22c592ff8d4900)
### [v6.16.0](https://github.com/felixmosh/bull-board/compare/v6.15.0...v6.16.0)

> 2025-12-25

### Features
- add Bun server adapter support (#1049) (Ahmed hanzala) [`c79bb25`](https://github.com/felixmosh/bull-board/pull/1049)

### Dependency Updates
- bump the npm_and_yarn group across 3 directories with 2 updates (#1047) (@dependabot[bot]) [`afaaf78`](https://github.com/felixmosh/bull-board/pull/1047)
- bump the npm_and_yarn group across 2 directories with 2 updates (#1041) (@dependabot[bot]) [`ee6ba59`](https://github.com/felixmosh/bull-board/pull/1041)

### Other Changes
- update yarn version (Felix Mosheev) [`1b0a291`](https://github.com/felixmosh/bull-board/commit/1b0a291492b945fe00ea4da7f8dd39370a456f25)
- update yarn.lock (Felix Mosheev) [`2e222b7`](https://github.com/felixmosh/bull-board/commit/2e222b73a8bf214e783e2f9cb91c9c0a942fd9bb)
- This PR adds `detail: { hide: true }` to all route registrations so that bull-board routes are hidden from OpenAPI documentation generated by @elysiajs/openapi. (#1048) (Kyle O'Connor) [`14fe3ca`](https://github.com/felixmosh/bull-board/pull/1048)
### [v6.15.0](https://github.com/felixmosh/bull-board/compare/v6.14.2...v6.15.0)

> 2025-12-05

### Features
- improve ui of Obliterate action (Felix Mosheev) [`3c9489e`](https://github.com/felixmosh/bull-board/commit/3c9489e2254cc22e26c781561ea740c34c32dbc3)

### Dependency Updates
- bump the npm_and_yarn group across 4 directories with 1 update (#1040) (@dependabot[bot]) [`e875f1d`](https://github.com/felixmosh/bull-board/pull/1040)
- bump node-forge (#1038) (@dependabot[bot]) [`4ef5be0`](https://github.com/felixmosh/bull-board/pull/1038)
- bump body-parser (#1037) (@dependabot[bot]) [`2aca43a`](https://github.com/felixmosh/bull-board/pull/1037)
- bump brace-expansion (#1033) (@dependabot[bot]) [`f3bf3dd`](https://github.com/felixmosh/bull-board/pull/1033)
- bump the npm_and_yarn group across 9 directories with 2 updates (#1032) (@dependabot[bot]) [`690dec3`](https://github.com/felixmosh/bull-board/pull/1032)
- bump brace-expansion (#1028) (@dependabot[bot]) [`309a2bc`](https://github.com/felixmosh/bull-board/pull/1028)

### Other Changes
- Add obliterate functionality for queue management (#1043) (Diptesh Choudhuri) [`5419c3d`](https://github.com/felixmosh/bull-board/pull/1043)
### [v6.14.2](https://github.com/felixmosh/bull-board/compare/v6.14.1...v6.14.2)

> 2025-11-12

### Bug Fixes
- prioritize Redis maxmemory over total_system_memory in stats (#1029) (Arunachalam Kalimuthu) [`c3f1b2e`](https://github.com/felixmosh/bull-board/pull/1029)

### Dependency Updates
- bump the npm_and_yarn group across 3 directories with 2 updates (#1027) (@dependabot[bot]) [`0265341`](https://github.com/felixmosh/bull-board/pull/1027)

### Other Changes
- bump to latest (Felix Mosheev) [`5ef7281`](https://github.com/felixmosh/bull-board/commit/5ef728112ef897d1e61148b1c1526a69565d4312)
- remove yarn install-state.gz (Felix Mosheev) [`9a77054`](https://github.com/felixmosh/bull-board/commit/9a77054d7c04792c505ecfe0ed36428efd9fc63a)
### [v6.14.1](https://github.com/felixmosh/bull-board/compare/v6.14.0...v6.14.1)

> 2025-11-09

### Bug Fixes
- Add explicit export for BaseAdapter to support modern moduleResolution options. Closes #1023 (#1024) (sergio paramo) [`1bca389`](https://github.com/felixmosh/bull-board/pull/1024)
- Add explicit export for BaseAdapter to support modern moduleResolution options. Closes #1023 (#1024) (sergio paramo) [`1bca389`](https://github.com/felixmosh/bull-board/commit/1bca38922323199385f070319244c170b6343c30)

### Dependency Updates
- bump the npm_and_yarn group across 2 directories with 1 update (#1026) (@dependabot[bot]) [`3a8dd55`](https://github.com/felixmosh/bull-board/pull/1026)

### Other Changes
- bump koa/bodyparser closes #1022 (Felix Mosheev) [`faaf59a`](https://github.com/felixmosh/bull-board/commit/faaf59aa1673e8fbcae322cb3de020772c2fdb9a)
### [v6.14.0](https://github.com/felixmosh/bull-board/compare/v6.13.1...v6.14.0)

> 2025-10-23

### Features
- add support for cleaning scheduled jobs (#1020) (Ｂｅｎ Ｔｅａ) [`33f34b2`](https://github.com/felixmosh/bull-board/pull/1020)

### Bug Fixes
- add @bull-board/api in examples/with-express (#1015) (Mox Alibudbud) [`0921816`](https://github.com/felixmosh/bull-board/pull/1015)

### [v6.13.1](https://github.com/felixmosh/bull-board/compare/v6.13.0...v6.13.1)

> 2025-10-15

### Features
- add Korean language support and update language configurations (#1014) (김정현 (Kim JungHyeon)) [`b8b5ae8`](https://github.com/felixmosh/bull-board/pull/1014)

### Bug Fixes
- replace release-it-yarn-workspaces with @release-it-plugins/workspaces (Felix Mosheev) [`acb2ab7`](https://github.com/felixmosh/bull-board/commit/acb2ab740707b5a4c870bb426b70138d8729e287)

### Dependency Updates
- bump the npm_and_yarn group across 1 directory with 2 updates (#1009) (@dependabot[bot]) [`84c6161`](https://github.com/felixmosh/bull-board/pull/1009)
- bump hono (#1006) (@dependabot[bot]) [`01d0f54`](https://github.com/felixmosh/bull-board/pull/1006)

### Other Changes
- Update README.md (Felix Mosheev) [`6f9c204`](https://github.com/felixmosh/bull-board/commit/6f9c2045afb0d25fbc6dd3bdae160c8278728572)
- Feature: Sails.js Example (#1011) (Nícolas Carvalho) [`7ddc5fa`](https://github.com/felixmosh/bull-board/pull/1011)
### [v6.13.0](https://github.com/felixmosh/bull-board/compare/v6.12.7...v6.13.0)

> 2025-09-20

### Features
- add collapsible menu state with persistence feature (#1008) (Simo Elalj) [`6b63304`](https://github.com/felixmosh/bull-board/pull/1008)

### Bug Fixes
- disable lazyCompilation on rsbuild config (Felix Mosheev) [`5eb113c`](https://github.com/felixmosh/bull-board/commit/5eb113c59bb8233e131cad1e327af6e54e5bc992)

### Chores
- update dependencies across packages (Felix Mosheev) [`b7ee4d7`](https://github.com/felixmosh/bull-board/commit/b7ee4d7a170fa43bcd94d0fb2c7fcfc9bcc1b397)

### Refactoring
- use zustand to persist menu state to localStorage (Felix Mosheev) [`8f8ee7f`](https://github.com/felixmosh/bull-board/commit/8f8ee7f7a8817d0db90d809aa182ff4c4a802657)

### Other Changes
- support clean each jobScheduler job (#1003) (Yoon) [`2752f2e`](https://github.com/felixmosh/bull-board/pull/1003)
### [v6.12.7](https://github.com/felixmosh/bull-board/compare/v6.12.6...v6.12.7)

> 2025-08-28

### Bug Fixes
- example imports (Felix Mosheev) [`fe66ec6`](https://github.com/felixmosh/bull-board/commit/fe66ec67c5bee7ff12f60ac9ceeea8a623f037f5)
- use node name in Menu to avoid duplicate parts (Felix Mosheev) [`32577f5`](https://github.com/felixmosh/bull-board/commit/32577f52a21983d7c98d95cdeddc657bb89b936d)

### Other Changes
- Update README.md (Felix Mosheev) [`2c11c49`](https://github.com/felixmosh/bull-board/commit/2c11c4953fed298f1cbf42a9611e1b01fbe4aaac)
### [v6.12.6](https://github.com/felixmosh/bull-board/compare/v6.12.5...v6.12.6)

> 2025-08-26

### Other Changes
- Explicit rootDir tsconfig for hapi (#999) (Jason Williams) [`838d50e`](https://github.com/felixmosh/bull-board/pull/999)
### [v6.12.5](https://github.com/felixmosh/bull-board/compare/v6.12.4...v6.12.5)

> 2025-08-23

### Bug Fixes
- update timeline status condition to exclude completed status (#998) (Drew Vlasnik) [`aad40cb`](https://github.com/felixmosh/bull-board/pull/998)

### [v6.12.4](https://github.com/felixmosh/bull-board/compare/v6.12.3...v6.12.4)

> 2025-08-21

### Bug Fixes
- tests (Felix Mosheev) [`06e6583`](https://github.com/felixmosh/bull-board/commit/06e6583f8f36557a575d4e158fd65849bf9bcfaa)

### Dependency Updates
- bump the npm_and_yarn group across 1 directory with 4 updates (#994) (@dependabot[bot]) [`863644a`](https://github.com/felixmosh/bull-board/pull/994)

### [v6.12.3](https://github.com/felixmosh/bull-board/compare/v6.12.2...v6.12.3)

> 2025-08-21

### Bug Fixes
- types closes #996 (Felix Mosheev) [`e4ced2a`](https://github.com/felixmosh/bull-board/commit/e4ced2a82ded4609a86b60f8edf174659510c84f)

### [v6.12.2](https://github.com/felixmosh/bull-board/compare/v6.12.1...v6.12.2)

> 2025-08-21

### Bug Fixes
- change api's `exports` field, closes #995 (Felix Mosheev) [`9e1ce31`](https://github.com/felixmosh/bull-board/commit/9e1ce316bd12441af3c36db6beabd9d84426a3a9)
- point all type imports to the proper exports, except nest.js which not works, closes #995 (Felix Mosheev) [`167467f`](https://github.com/felixmosh/bull-board/commit/167467f5b546fe9a7b52e93d663a4ae20c2a84a0)

### [v6.12.1](https://github.com/felixmosh/bull-board/compare/v6.12.0...v6.12.1)

> 2025-08-20

### Bug Fixes
- add missing exports (Felix Mosheev) [`dfdf26c`](https://github.com/felixmosh/bull-board/commit/dfdf26c10982944bed0d125d8c066981102261d3)

### Dependency Updates
- bump the npm_and_yarn group across 2 directories with 1 update (#988) (@dependabot[bot]) [`0637ea8`](https://github.com/felixmosh/bull-board/pull/988)
- bump the npm_and_yarn group across 1 directory with 2 updates (#987) (@dependabot[bot]) [`48bfa6e`](https://github.com/felixmosh/bull-board/pull/987)

### Other Changes
- Allow importing api/*Adapter (#993) (Aarne Laur) [`94a3805`](https://github.com/felixmosh/bull-board/pull/993)
### [v6.12.0](https://github.com/felixmosh/bull-board/compare/v6.11.2...v6.12.0)

> 2025-07-24

### Bug Fixes
- types (Felix Mosheev) [`eae2952`](https://github.com/felixmosh/bull-board/commit/eae29523b793862888c1ebfa1a8aabe5c79b7aed)

### Other Changes
- Feat add visibility guard (#986) (Felix Mosheev) [`f68ae8b`](https://github.com/felixmosh/bull-board/pull/986)
- Feat add visibility guard (#986) (Felix Mosheev) [`f68ae8b`](https://github.com/felixmosh/bull-board/commit/f68ae8b580b2b8d437e27c4f0c89a33351c8ae51)
### [v6.11.2](https://github.com/felixmosh/bull-board/compare/v6.11.1...v6.11.2)

> 2025-07-22

### Features
- add danish translations (#982) (Mattias Fjellvang) [`303ee8c`](https://github.com/felixmosh/bull-board/pull/982)
- add British English locale support (#981) (Mattias Fjellvang) [`225aa21`](https://github.com/felixmosh/bull-board/pull/981)

### Dependency Updates
- bump the npm_and_yarn group across 3 directories with 1 update (#983) (@dependabot[bot]) [`6ee7085`](https://github.com/felixmosh/bull-board/pull/983)
- bump the npm_and_yarn group across 1 directory with 2 updates (#979) (@dependabot[bot]) [`bbad8e5`](https://github.com/felixmosh/bull-board/pull/979)
- bump brace-expansion (#978) (@dependabot[bot]) [`7916eb9`](https://github.com/felixmosh/bull-board/pull/978)

### Other Changes
- Update README.md (Felix Mosheev) [`02b94bd`](https://github.com/felixmosh/bull-board/commit/02b94bd28503b09f74c2d7a12ae8d0a9989512bf)
- Update README.md (Felix Mosheev) [`910c8d8`](https://github.com/felixmosh/bull-board/commit/910c8d8af114a986729b917fc830899d877c39c5)
### [v6.11.1](https://github.com/felixmosh/bull-board/compare/v6.11.0...v6.11.1)

> 2025-07-15

### Bug Fixes
- remove unused import (Felix Mosheev) [`314c69e`](https://github.com/felixmosh/bull-board/commit/314c69eecdef029503ec41c92d75c01e8dc84350)

### Other Changes
- bump versions (Felix Mosheev) [`75e57f8`](https://github.com/felixmosh/bull-board/commit/75e57f8ebdc0ade9f6010fec2213e95500d158f9)
- migrate to oxlint (Felix Mosheev) [`67549ee`](https://github.com/felixmosh/bull-board/commit/67549ee20f7e1eed91796f5eba0bd4faa4d0a595)
- Switch to file streaming to improve memory efficiency (#976) (DanielS) [`33834f3`](https://github.com/felixmosh/bull-board/pull/976)
### [v6.11.0](https://github.com/felixmosh/bull-board/compare/v6.10.1...v6.11.0)

> 2025-07-03

### Features
- Add Japanese language (#969) (Yosuke Nakaguchi) [`11fb3a4`](https://github.com/felixmosh/bull-board/pull/969)

### Bug Fixes
- use types from source (Felix Mosheev) [`0331d38`](https://github.com/felixmosh/bull-board/commit/0331d38bd2d78a68dab4fe0bce35aa94eb048b38)

### Dependency Updates
- bump brace-expansion (#967) (@dependabot[bot]) [`56b5cef`](https://github.com/felixmosh/bull-board/pull/967)
- bump the npm_and_yarn group across 2 directories with 1 update (#966) (@dependabot[bot]) [`aefae9d`](https://github.com/felixmosh/bull-board/pull/966)

### Other Changes
- bump lock (Felix Mosheev) [`7573df1`](https://github.com/felixmosh/bull-board/commit/7573df1541120fd25e3525df5b005ba69b9f9197)
- Other/resizable left panel (#972) (Jaroslaw Weber) [`13648e6`](https://github.com/felixmosh/bull-board/pull/972)
- Addition of Turkish Language (#970) (Berk Altıok) [`e0a17bd`](https://github.com/felixmosh/bull-board/pull/970)
### [v6.10.1](https://github.com/felixmosh/bull-board/compare/v6.10.0...v6.10.1)

> 2025-06-10

### Features
- improve fastifyAdapter types. (Felix Mosheev) [`64ae4d1`](https://github.com/felixmosh/bull-board/commit/64ae4d17b5da7878b3851d1f05ebe6330642e4cc)

### Bug Fixes
- remove @bull-board/express as peer dependency (#963) (Ilham Hanif) [`83c11bb`](https://github.com/felixmosh/bull-board/pull/963)

### Dependency Updates
- bump the npm_and_yarn group across 1 directory with 2 updates (#961) (@dependabot[bot]) [`3d19d0b`](https://github.com/felixmosh/bull-board/pull/961)

### Other Changes
- update lock (Felix Mosheev) [`13fff8a`](https://github.com/felixmosh/bull-board/commit/13fff8aff6b75c175efa34dd462cbc3b7b156d13)
- bump yarn (Felix Mosheev) [`156e989`](https://github.com/felixmosh/bull-board/commit/156e98922d73e047cac0ea8b1566962bfc6efb1e)
### [v6.10.0](https://github.com/felixmosh/bull-board/compare/v6.9.6...v6.10.0)

> 2025-06-08

### Features
- save dashboard sorting in settings, closes #955 (Felix Mosheev) [`5645541`](https://github.com/felixmosh/bull-board/commit/5645541d0008374989c3a9e8388bbd1fccc1acf7)

### Bug Fixes
- fix build (Felix Mosheev) [`edc3dcd`](https://github.com/felixmosh/bull-board/commit/edc3dcd22ff4a7bb9bbdb7a4febd93eddba99418)
- make hono a peer dependency (#957) (Jonah Snider) [`6ac228b`](https://github.com/felixmosh/bull-board/pull/957)

### Dependency Updates
- bump the npm_and_yarn group across 1 directory with 2 updates (#958) (@dependabot[bot]) [`6f48998`](https://github.com/felixmosh/bull-board/pull/958)
- bump path-to-regexp (#951) (@dependabot[bot]) [`5244263`](https://github.com/felixmosh/bull-board/pull/951)

### Other Changes
- deps bump (Felix Mosheev) [`80fd6ff`](https://github.com/felixmosh/bull-board/commit/80fd6ff436b83e5f8cd36d329a9364f52c5ca553)
- fix build (Felix Mosheev) [`edc3dcd`](https://github.com/felixmosh/bull-board/commit/edc3dcd22ff4a7bb9bbdb7a4febd93eddba99418)
- Do not apply global prefix if excluded in NestJS config (#959) (Felix Jankowski) [`3a4b015`](https://github.com/felixmosh/bull-board/pull/959)
### [v6.9.6](https://github.com/felixmosh/bull-board/compare/v6.9.5...v6.9.6)

> 2025-05-07

### Bug Fixes
- use glob callback instead of promise (#950) (Jonas Strassel) [`6465ff1`](https://github.com/felixmosh/bull-board/pull/950)

### Other Changes
- update lock (Felix Mosheev) [`079557d`](https://github.com/felixmosh/bull-board/commit/079557d7b1b397e65c88ed73c85d276728ed749d)
### [v6.9.5](https://github.com/felixmosh/bull-board/compare/v6.9.4...v6.9.5)

> 2025-05-03

### Other Changes
- Bump to Yarn 4 (Felix Mosheev) [`fa92ebc`](https://github.com/felixmosh/bull-board/commit/fa92ebc6a1cf52f5e0cb07a90fd37ef4848c56c7)
- Rollback release-it (Felix Mosheev) [`bc1b050`](https://github.com/felixmosh/bull-board/commit/bc1b050bd638afc8f5c94dbdc6fe6ba05137552d)
- Rollback eslint (Felix Mosheev) [`f535908`](https://github.com/felixmosh/bull-board/commit/f5359088bdb1b06a5b40e0a6e826e57b59fa916f)
### [v6.9.4](https://github.com/felixmosh/bull-board/compare/v6.9.3...v6.9.4)

> 2025-05-03

### Bug Fixes
- use node:fs instead of `Bun.fs` in `ElysiaAdapter` (#947) (Jonas Strassel) [`f40fd7e`](https://github.com/felixmosh/bull-board/pull/947)

### Dependency Updates
- bump formidable (#946) (@dependabot[bot]) [`8096a23`](https://github.com/felixmosh/bull-board/pull/946)

### Refactoring
- make use of async&await (Felix Mosheev) [`89b981f`](https://github.com/felixmosh/bull-board/commit/89b981f8c33d917f3d5311691eca21dd88158481)
- change types path (Felix Mosheev) [`b3f2c62`](https://github.com/felixmosh/bull-board/commit/b3f2c6283c39468a05fad433beaebf90d8d2473b)

### [v6.9.3](https://github.com/felixmosh/bull-board/compare/v6.9.2...v6.9.3)

> 2025-05-03

### Features
- Add job URL template (#948) (Aidan Hibbard) [`6d6d356`](https://github.com/felixmosh/bull-board/pull/948)

### Dependency Updates
- bump the npm_and_yarn group across 4 directories with 1 update (#944) (@dependabot[bot]) [`4c3f336`](https://github.com/felixmosh/bull-board/pull/944)
- bump the npm_and_yarn group across 4 directories with 1 update (#943) (@dependabot[bot]) [`799e46d`](https://github.com/felixmosh/bull-board/pull/943)

### Refactoring
- make externalJobUrl to be a function that returns an ExternalJobURL type (Felix Mosheev) [`9eea6df`](https://github.com/felixmosh/bull-board/commit/9eea6df3bd9fee8c6c20f72ac1aa823b244ffcde)

### [v6.9.2](https://github.com/felixmosh/bull-board/compare/v6.9.1...v6.9.2)

> 2025-04-17

### Bug Fixes
- Hide pause all button if all queues are in readOnlyMode (Felix Mosheev) [`86ff34c`](https://github.com/felixmosh/bull-board/commit/86ff34cd41e2d9a925a8af74d4a5e0e0e28f84a2)

### Dependency Updates
- bump the npm_and_yarn group across 4 directories with 1 update (#939) (@dependabot[bot]) [`616afbd`](https://github.com/felixmosh/bull-board/pull/939)

### [v6.9.1](https://github.com/felixmosh/bull-board/compare/v6.9.0...v6.9.1)

> 2025-04-11

### Bug Fixes
- handle null as a progress, closes #935 #936 (Felix Mosheev) [`cac190b`](https://github.com/felixmosh/bull-board/commit/cac190b9b426f246a73b8bfcec67e51d173d3135)

### Dependency Updates
- bump the npm_and_yarn group across 2 directories with 1 update (#934) (@dependabot[bot]) [`eb8a54f`](https://github.com/felixmosh/bull-board/pull/934)

### [v6.9.0](https://github.com/felixmosh/bull-board/compare/v6.8.3...v6.9.0)

> 2025-04-08

### Features
- sort queues by # of jobs with a particular status on the dashboard (#875) (Divyansh Singh) [`ea2a63f`](https://github.com/felixmosh/bull-board/pull/875)

### Refactoring
- extract sorting to hook (Felix Mosheev) [`982f0e0`](https://github.com/felixmosh/bull-board/commit/982f0e092152fe9fce83a29286bbc2125c0a7f87)

### [v6.8.3](https://github.com/felixmosh/bull-board/compare/v6.8.2...v6.8.3)

> 2025-04-07

### Dependency Updates
- bump the npm_and_yarn group across 3 directories with 6 updates (#927) (@dependabot[bot]) [`afb75ce`](https://github.com/felixmosh/bull-board/pull/927)

### Other Changes
- Add job action buttons to "prioritized" status (#931) (Magnus Bergmark) [`88bbd85`](https://github.com/felixmosh/bull-board/pull/931)
### [v6.8.2](https://github.com/felixmosh/bull-board/compare/v6.8.1...v6.8.2)

> 2025-04-06

### Other Changes
- bump bullmq dep to latest & fix types, closes #920 (Felix Mosheev) [`a7dc285`](https://github.com/felixmosh/bull-board/commit/a7dc285003e8a929366c2fa20853c34028aad586)
### [v6.8.1](https://github.com/felixmosh/bull-board/compare/v6.8.0...v6.8.1)

> 2025-04-05

### Other Changes
- Bump deps (Felix Mosheev) [`7f380e1`](https://github.com/felixmosh/bull-board/commit/7f380e1db924cdf41c3cfee0ec1f60e7c011a939)
### [v6.8.0](https://github.com/felixmosh/bull-board/compare/v6.7.10...v6.8.0)

> 2025-04-03

### Features
- Queue name alias (#922) (Matt Pardee) [`5435afc`](https://github.com/felixmosh/bull-board/pull/922)

### Bug Fixes
- Fix import (#910) (Alex Olishevskii) [`cbdb24a`](https://github.com/felixmosh/bull-board/pull/910)

### Dependency Updates
- bump the npm_and_yarn group across 3 directories with 3 updates (#916) (@dependabot[bot]) [`ab7a052`](https://github.com/felixmosh/bull-board/pull/916)

### Refactoring
- rename aliasName prop to displayName (Felix Mosheev) [`015524d`](https://github.com/felixmosh/bull-board/commit/015524d5875bdb779a8c32a38d7bbc57778eb9d8)

### Other Changes
- Update README.md (Felix Mosheev) [`63f3c79`](https://github.com/felixmosh/bull-board/commit/63f3c7973399c89d413b0bb9aca544ff5defe949)
- Improve Elysia example by resolving Bun build issue caused by eval. (#915) (Alex Olishevskii) [`950b32b`](https://github.com/felixmosh/bull-board/pull/915)
- Fix import (#910) (Alex Olishevskii) [`cbdb24a`](https://github.com/felixmosh/bull-board/pull/910)
- Nestjs Auth Documentation (#906) (Juan David) [`591aec7`](https://github.com/felixmosh/bull-board/pull/906)
### [v6.7.10](https://github.com/felixmosh/bull-board/compare/v6.7.9...v6.7.10)

> 2025-02-27

### Features
- add NestJS Fastify authentication example with basic structure and configurations (#905) (@arfath77) [`f04f90a`](https://github.com/felixmosh/bull-board/pull/905)

### Dependency Updates
- bump the npm_and_yarn group across 2 directories with 2 updates (#899) (@dependabot[bot]) [`d54bf7d`](https://github.com/felixmosh/bull-board/pull/899)

### Other Changes
- Now able to interact with specific jobs with id's containing special char's (#901) (Rod Howard) [`05bdd64`](https://github.com/felixmosh/bull-board/pull/901)
### [v6.7.9](https://github.com/felixmosh/bull-board/compare/v6.7.8...v6.7.9)

> 2025-02-21

### Bug Fixes
- convert to array before filter (Felix Mosheev) [`e7a9deb`](https://github.com/felixmosh/bull-board/commit/e7a9debc404bc6027bbc69bf8906098401d24f7e)

### Dependency Updates
- bump the npm_and_yarn group across 2 directories with 1 update (#897) (@dependabot[bot]) [`9aa9578`](https://github.com/felixmosh/bull-board/pull/897)

### Other Changes
- Update README.md (Felix Mosheev) [`8898c3b`](https://github.com/felixmosh/bull-board/commit/8898c3b187bec8f79ed51e84e42cddea615c861d)
### [v6.7.8](https://github.com/felixmosh/bull-board/compare/v6.7.7...v6.7.8)

> 2025-02-19

### Bug Fixes
- apply pauseAll & resumeAll only on none read-only queues (Felix Mosheev) [`668768f`](https://github.com/felixmosh/bull-board/commit/668768fd971d6aee7436752e2a780fe6bf737c9c)

### [v6.7.7](https://github.com/felixmosh/bull-board/compare/v6.7.6...v6.7.7)

> 2025-02-09

### Bug Fixes
- use errors statusCode if available (Felix Mosheev) [`5995a64`](https://github.com/felixmosh/bull-board/commit/5995a64229ca0215fadbe087bcafcf5299c21bcb)

### [v6.7.6](https://github.com/felixmosh/bull-board/compare/v6.7.5...v6.7.6)

> 2025-02-09

### Bug Fixes
- hide stack trace on none dev env (Felix Mosheev) [`6e45681`](https://github.com/felixmosh/bull-board/commit/6e456816ef8152cc4813aec84eac804794ccdacf)

### Dependency Updates
- bump the npm_and_yarn group across 3 directories with 1 update (#895) (@dependabot[bot]) [`1d8df9e`](https://github.com/felixmosh/bull-board/pull/895)

### Chores
- update @nestjs/bull-shared dependency range (#891) (Nivek Huang) [`09e169e`](https://github.com/felixmosh/bull-board/pull/891)

### [v6.7.5](https://github.com/felixmosh/bull-board/compare/v6.7.4...v6.7.5)

> 2025-02-09

### Bug Fixes
- Fix readme typo (Felix Mosheev) [`202fc9a`](https://github.com/felixmosh/bull-board/commit/202fc9aadc0c136b604ddcc32d6895c95b61367a)
- prevent bull title to overflow, closes #885 (Felix Mosheev) [`fa0174d`](https://github.com/felixmosh/bull-board/commit/fa0174d2b64f07753fe205a9b03ac44ec1ad375d)

### Other Changes
- Fix readme typo (Felix Mosheev) [`202fc9a`](https://github.com/felixmosh/bull-board/commit/202fc9aadc0c136b604ddcc32d6895c95b61367a)
### [v6.7.4](https://github.com/felixmosh/bull-board/compare/v6.7.3...v6.7.4)

> 2025-01-30

### Bug Fixes
- use older js reverse method (Felix Mosheev) [`d8b01d9`](https://github.com/felixmosh/bull-board/commit/d8b01d9eb59063e6999769658e8f97e635f4a723)

### [v6.7.3](https://github.com/felixmosh/bull-board/compare/v6.7.2...v6.7.3)

> 2025-01-30

### Bug Fixes
- reverse array to display recent errors (#886) (@ahnwarez) [`0e67d96`](https://github.com/felixmosh/bull-board/pull/886)

### [v6.7.2](https://github.com/felixmosh/bull-board/compare/v6.7.1...v6.7.2)

> 2025-01-29

### Bug Fixes
- remove hash tags from queue name to display, closes #884 (Felix Mosheev) [`75cbe62`](https://github.com/felixmosh/bull-board/commit/75cbe627893e3297cca55878c2bfcaa4b6b662be)

### Refactoring
- improve progress text position (Felix Mosheev) [`42e4127`](https://github.com/felixmosh/bull-board/commit/42e412718be7bb162884bd24bb1342275db3811c)

### [v6.7.1](https://github.com/felixmosh/bull-board/compare/v6.7.0...v6.7.1)

> 2025-01-20

### Bug Fixes
- allow nestjs v11 (#880) (Snigdha Singh) [`b51fd8b`](https://github.com/felixmosh/bull-board/pull/880)

### [v6.7.0](https://github.com/felixmosh/bull-board/compare/v6.6.2...v6.7.0)

> 2025-01-19

### Bug Fixes
- show only relevant option in overview dropdown (Felix Mosheev) [`98aaa5d`](https://github.com/felixmosh/bull-board/commit/98aaa5d7cf70ca1534b466dcdb4af4327cf32e3d)
- apply settings default tab on failed status as well. (Felix Mosheev) [`11cf428`](https://github.com/felixmosh/bull-board/commit/11cf428a97f5a59c8661f2d7ba93f346a70dd2dd)

### Other Changes
- F/692 pause resume jobs at once (#868) (@ahnwarez) [`62ecfbb`](https://github.com/felixmosh/bull-board/pull/868)
### [v6.6.2](https://github.com/felixmosh/bull-board/compare/v6.6.1...v6.6.2)

> 2025-01-14

### Bug Fixes
- use @ladjs/koa-views instead of deprecated koa-views, closes #876 (Felix Mosheev) [`1b58876`](https://github.com/felixmosh/bull-board/commit/1b58876fc5810dfe2babc9baac7d8661936b100e)

### Dependency Updates
- bump the npm_and_yarn group across 1 directory with 2 updates (#871) (@dependabot[bot]) [`eac5169`](https://github.com/felixmosh/bull-board/pull/871)

### [v6.6.1](https://github.com/felixmosh/bull-board/compare/v6.6.0...v6.6.1)

> 2025-01-05

### Bug Fixes
- show search only when there are more than 5 queues (Felix Mosheev) [`85cabcb`](https://github.com/felixmosh/bull-board/commit/85cabcb5d7728352c17a4380add2e0800b431519)

### [v6.6.0](https://github.com/felixmosh/bull-board/compare/v6.5.4...v6.6.0)

> 2025-01-05

### Dependency Updates
- bump the npm_and_yarn group across 1 directory with 7 updates (#864) (@dependabot[bot]) [`6a2edb4`](https://github.com/felixmosh/bull-board/pull/864)

### Refactoring
- improve style (Felix Mosheev) [`0a1004a`](https://github.com/felixmosh/bull-board/commit/0a1004ac36a6d4eed0f769496e0aa5f572b36a30)
- extract QueueTree to separate component (Felix Mosheev) [`c33a352`](https://github.com/felixmosh/bull-board/commit/c33a352f6098cc44c4b68c97dac5df2e44c369f7)

### Other Changes
- Extract repo link to env (Felix Mosheev) [`2bdb7af`](https://github.com/felixmosh/bull-board/commit/2bdb7af216c46603e6b844ecb12af3bdf2564266)
- Feature: Group queues in Menu (#867) (@ahnwarez) [`094fcc1`](https://github.com/felixmosh/bull-board/pull/867)
### [v6.5.4](https://github.com/felixmosh/bull-board/compare/v6.5.3...v6.5.4)

> 2024-12-26

### Features
- add devcontainer (#859) (@spotlesscoder) [`217b9c0`](https://github.com/felixmosh/bull-board/pull/859)

### Bug Fixes
- dependencies (#860) (@spotlesscoder) [`988bf71`](https://github.com/felixmosh/bull-board/pull/860)

### Dependency Updates
- bump nanoid (#861) (@dependabot[bot]) [`f491b2c`](https://github.com/felixmosh/bull-board/pull/861)
- bump the npm_and_yarn group across 5 directories with 3 updates (#857) (@dependabot[bot]) [`b68e808`](https://github.com/felixmosh/bull-board/pull/857)

### Other Changes
- add express 5 as optional version (Felix Mosheev) [`1731150`](https://github.com/felixmosh/bull-board/commit/173115087acf83834bd932bee8a272752304c34c)
### [v6.5.3](https://github.com/felixmosh/bull-board/compare/v6.5.2...v6.5.3)

> 2024-11-20

### Bug Fixes
- show actions for "waiting children" jobs just as for "waiting" ones (#855) (Jacek Tomaszewski) [`651e58d`](https://github.com/felixmosh/bull-board/pull/855)

### Dependency Updates
- bump the npm_and_yarn group across 6 directories with 1 update (#853) (@dependabot[bot]) [`610fcc2`](https://github.com/felixmosh/bull-board/pull/853)

### Other Changes
- bump hono version (Felix Mosheev) [`ca566d6`](https://github.com/felixmosh/bull-board/commit/ca566d67816de38f417b4f12b53ca760f3c7aadb)
### [v6.5.2](https://github.com/felixmosh/bull-board/compare/v6.5.1...v6.5.2)

> 2024-11-16

### Bug Fixes
- support for older BullMQ versions, round 2 (Felix Mosheev) [`1634438`](https://github.com/felixmosh/bull-board/commit/1634438317f1cc7c429e41540e8c7e3587df2fb2)

### [v6.5.1](https://github.com/felixmosh/bull-board/compare/v6.5.0...v6.5.1)

> 2024-11-16

### Bug Fixes
- elysia readme (Felix Mosheev) [`3f92a7e`](https://github.com/felixmosh/bull-board/commit/3f92a7e092ada9b01ec4b3076dc641291a44ee2a)
- add Elysia to main readme (Felix Mosheev) [`5cb902a`](https://github.com/felixmosh/bull-board/commit/5cb902a5a9825a94fae4f7933aceddc10daf2a1b)
- revert support for older BullMQ versions (Felix Mosheev) [`00fd989`](https://github.com/felixmosh/bull-board/commit/00fd989dc9bbcc4e163bbf49354d66811a06b5a8)
- Fix h3 adapter route param decode (#852) (Simon Kirsten) [`40ece46`](https://github.com/felixmosh/bull-board/pull/852)

### Other Changes
- Fix h3 adapter route param decode (#852) (Simon Kirsten) [`40ece46`](https://github.com/felixmosh/bull-board/pull/852)
### [v6.5.0](https://github.com/felixmosh/bull-board/compare/v6.4.1...v6.5.0)

> 2024-11-13

### Bug Fixes
- handle unsupported locale without errors (Felix Mosheev) [`64ee653`](https://github.com/felixmosh/bull-board/commit/64ee65347d20db424c34890ace49a589eaf02a31)
- show loading error only on dev (Felix Mosheev) [`0f2a40b`](https://github.com/felixmosh/bull-board/commit/0f2a40bbca741db0a3e58057ea45a564578df6ef)

### Other Changes
- elysia style fix (Felix Mosheev) [`5408c73`](https://github.com/felixmosh/bull-board/commit/5408c73dd72433cbd1cad0e9a5fe645df5a0aad3)
- Add elysia adapter (with fixes) (#851) (Kravets) [`0654e19`](https://github.com/felixmosh/bull-board/pull/851)
### [v6.4.1](https://github.com/felixmosh/bull-board/compare/v6.4.0...v6.4.1)

> 2024-11-13

### Features
- remove babel.config & webpack (Felix Mosheev) [`0677784`](https://github.com/felixmosh/bull-board/commit/06777841932d253d3adf8b669be3b4f393f9a1cc)

### Bug Fixes
- allow usage of bullmq-pro, closes #849 (Felix Mosheev) [`9f294ae`](https://github.com/felixmosh/bull-board/commit/9f294ae169a09f4b11cd843a3f4304750b315134)

### Dependency Updates
- bump webpack in the npm_and_yarn group across 1 directory (#848) (@dependabot[bot]) [`6f3bdcc`](https://github.com/felixmosh/bull-board/pull/848)

### Other Changes
- Deps bump (Felix Mosheev) [`b00834d`](https://github.com/felixmosh/bull-board/commit/b00834d453257975b65312101f9b6bbe51155637)
- Revert "Add elysia adapter (#769)" (Felix Mosheev) [`4b175fa`](https://github.com/felixmosh/bull-board/commit/4b175fae5ce5ce8485e74cacc88d0428e681b7d0)
- Add elysia adapter (#769) (Kravets) [`f07c544`](https://github.com/felixmosh/bull-board/pull/769)
### [v6.4.0](https://github.com/felixmosh/bull-board/compare/v6.3.3...v6.4.0)

> 2024-11-12

### Features
- paused jobs: support edit/duplicate/clean (#846) (Notalifeform) [`c020980`](https://github.com/felixmosh/bull-board/pull/846)

### [v6.3.3](https://github.com/felixmosh/bull-board/compare/v6.3.2...v6.3.3)

> 2024-10-31

### Bug Fixes
- handle an error when highlighting an unmount component, occurs when navigating between tabs (Felix Mosheev) [`9add4ed`](https://github.com/felixmosh/bull-board/commit/9add4ed37d822c8e5bbf0973d553c2f4ed503910)
- failed status should show Error tab at start (Felix Mosheev) [`7cad06e`](https://github.com/felixmosh/bull-board/commit/7cad06e73a2a79c8c19206c79810eb623e47ca82)

### [v6.3.2](https://github.com/felixmosh/bull-board/compare/v6.3.1...v6.3.2)

> 2024-10-29

### Bug Fixes
- add check in each one of bull queue adapters (Felix Mosheev) [`d0e42c7`](https://github.com/felixmosh/bull-board/commit/d0e42c7bf689400a4768e806ed1c774bafe77cab)

### [v6.3.1](https://github.com/felixmosh/bull-board/compare/v6.3.0...v6.3.1)

> 2024-10-26

### Other Changes
- missing translations (#842) (Diego Fabricio) [`9b2e0c9`](https://github.com/felixmosh/bull-board/pull/842)
### [v6.3.0](https://github.com/felixmosh/bull-board/compare/v6.2.4...v6.3.0)

> 2024-10-23

### Features
- refactor styles and some behavior of dashboard queue filter (Felix Mosheev) [`b821a84`](https://github.com/felixmosh/bull-board/commit/b821a84c4e3fdb24598121570ec9be3d7376c69a)
- add status filters on overview page (#840) (@arnaudvalle) [`4d0ae3d`](https://github.com/felixmosh/bull-board/pull/840)

### Bug Fixes
- improve failed locale, fallback to en-US (Felix Mosheev) [`6ecc79d`](https://github.com/felixmosh/bull-board/commit/6ecc79d6820fd5cd6826616db363cb72b2cbdc26)
- add body parser to koa adapter, closes #841 (Felix Mosheev) [`60952e8`](https://github.com/felixmosh/bull-board/commit/60952e8a053f3407f5459ae74a086b4141c7e025)

### Other Changes
- bump deps (Felix Mosheev) [`a095204`](https://github.com/felixmosh/bull-board/commit/a0952045da25f7a33e8f19b29185d143c2a73ecc)
### [v6.2.4](https://github.com/felixmosh/bull-board/compare/v6.2.3...v6.2.4)

> 2024-10-21

### Bug Fixes
- improve dark mode of json editor (Felix Mosheev) [`ca327b7`](https://github.com/felixmosh/bull-board/commit/ca327b70fd34f89a5bbb9a264f113c4c0fd4f5cf)
- wait for few seconds before opening the page (prevent the ejs file is not exists) (Felix Mosheev) [`e7ff021`](https://github.com/felixmosh/bull-board/commit/e7ff021b045a8089482fcca9ee3fba6d0384c5cf)
- RangeError: Invalid time value, closes #839 (Felix Mosheev) [`e61f702`](https://github.com/felixmosh/bull-board/commit/e61f702a49487e525dbc744c3aa11627c0e253bb)

### [v6.2.3](https://github.com/felixmosh/bull-board/compare/v6.2.2...v6.2.3)

> 2024-10-17

### Bug Fixes
- improve tooltip dark mode (Felix Mosheev) [`2131355`](https://github.com/felixmosh/bull-board/commit/2131355f11d4a27f15a05b7c1358f83165c5601c)

### [v6.2.2](https://github.com/felixmosh/bull-board/compare/v6.2.1...v6.2.2)

> 2024-10-16

### Bug Fixes
- Fix dateFnsLocale for French and Spanish languages for job duration (#836) (Diego Fabricio) [`21129ab`](https://github.com/felixmosh/bull-board/pull/836)

### Dependency Updates
- bump the npm_and_yarn group across 2 directories with 1 update (#837) (@dependabot[bot]) [`463f5e1`](https://github.com/felixmosh/bull-board/pull/837)

### Refactoring
- use map over multiple if statements (Felix Mosheev) [`b2f9f84`](https://github.com/felixmosh/bull-board/commit/b2f9f848d4c63d69cf21dd3e91389ee9ab1b6739)

### Other Changes
- Fix dateFnsLocale for French and Spanish languages for job duration (#836) (Diego Fabricio) [`21129ab`](https://github.com/felixmosh/bull-board/pull/836)
### [v6.2.1](https://github.com/felixmosh/bull-board/compare/v6.2.0...v6.2.1)

> 2024-10-14

### Refactoring
- improve dark mode color mapping (Felix Mosheev) [`ee2991b`](https://github.com/felixmosh/bull-board/commit/ee2991ba9c9e88baafa9be946224124e141383c0)

### [v6.2.0](https://github.com/felixmosh/bull-board/compare/v6.1.0...v6.2.0)

> 2024-10-14

### Dependency Updates
- bump the npm_and_yarn group across 5 directories with 2 updates (#834) (@dependabot[bot]) [`9ef8531`](https://github.com/felixmosh/bull-board/pull/834)

### Refactoring
- remove next-theme (Felix Mosheev) [`3dfd4eb`](https://github.com/felixmosh/bull-board/commit/3dfd4ebe7dde3acedb6106f53b1d971a8e08b67b)
- extract language watch to custom hook (Felix Mosheev) [`ea31800`](https://github.com/felixmosh/bull-board/commit/ea318008cac106239bd971f1ca958558b5345304)

### Other Changes
- Dark mode 🌙 (#835) (Diego Fabricio) [`278559f`](https://github.com/felixmosh/bull-board/pull/835)
### [v6.1.0](https://github.com/felixmosh/bull-board/compare/v6.0.2...v6.1.0)

> 2024-10-12

### Other Changes
- Spanish language added (#833) (Diego Fabricio) [`37df0ce`](https://github.com/felixmosh/bull-board/pull/833)
### [v6.0.2](https://github.com/felixmosh/bull-board/compare/v6.0.1...v6.0.2)

> 2024-10-10

### Other Changes
- replace webpack with rsbuild (Felix Mosheev) [`a6869f1`](https://github.com/felixmosh/bull-board/commit/a6869f14619f12d85932f7706f04fdfc95f2011c)
### [v6.0.1](https://github.com/felixmosh/bull-board/compare/v6.0.0...v6.0.1)

> 2024-10-10

### Refactoring
- small change (Felix Mosheev) [`2dd2d38`](https://github.com/felixmosh/bull-board/commit/2dd2d3893f2db154932b5510ea027474bfd7f4e9)

### Other Changes
- Bump example deps (Felix Mosheev) [`675cbb3`](https://github.com/felixmosh/bull-board/commit/675cbb312bd43e284417b5941874036fb2c706ef)
- Show percentage when progress is an object (#828) (Diego Fabricio) [`352ca02`](https://github.com/felixmosh/bull-board/pull/828)
## [v6.0.0](https://github.com/felixmosh/bull-board/compare/v5.23.0...v6.0.0)

> 2024-09-29

### Dependency Updates
- bump the npm_and_yarn group across 1 directory with 4 updates (#826) (@dependabot[bot]) [`4d645b8`](https://github.com/felixmosh/bull-board/pull/826)

### Other Changes
- Bump min node to 20 (Felix Mosheev) [`a781fcd`](https://github.com/felixmosh/bull-board/commit/a781fcd4945c8b3337068a56e80e92e4de4f3daf)
- Update fastify dependencies to suport v5 (#824) (Mihail) [`ef1784c`](https://github.com/felixmosh/bull-board/pull/824)
### [v5.23.0](https://github.com/felixmosh/bull-board/compare/v5.22.0...v5.23.0)

> 2024-09-19

### Features
- add duplicate job, closes #426 (Felix Mosheev) [`6c8f92a`](https://github.com/felixmosh/bull-board/commit/6c8f92aa52e90bab0505e8c29d8e5e42e38bd5e4)

### [v5.22.0](https://github.com/felixmosh/bull-board/compare/v5.21.7...v5.22.0)

> 2024-09-18

### Features
- improve progress bar svg based on https://x.com/devongovett/status/1835692034104918053/photo/1 (Felix Mosheev) [`236065f`](https://github.com/felixmosh/bull-board/commit/236065f282d1e85a88954e42941e126beb341ceb)

### Bug Fixes
- types (Felix Mosheev) [`4695e7c`](https://github.com/felixmosh/bull-board/commit/4695e7c7457a6774b1264e7bb3864620c23a5443)

### Dependency Updates
- bump the npm_and_yarn group across 1 directory with 2 updates (#821) (@dependabot[bot]) [`51bf3ba`](https://github.com/felixmosh/bull-board/pull/821)
- bump the npm_and_yarn group across 6 directories with 4 updates (#818) (@dependabot[bot]) [`4cf9272`](https://github.com/felixmosh/bull-board/pull/818)

### Other Changes
- Feat: add job data update, closes #713,#796 (Felix Mosheev) [`93e167d`](https://github.com/felixmosh/bull-board/commit/93e167dc730489dfe6efe2975a748b51c9efa2fa)
### [v5.21.7](https://github.com/felixmosh/bull-board/compare/v5.21.6...v5.21.7)

> 2024-09-15

### Bug Fixes
- translate job confirm messages (Felix Mosheev) [`6ffff3b`](https://github.com/felixmosh/bull-board/commit/6ffff3b4fdc06ab1a2efe2a02413d5b9670fc0a2)
- prevent linebreak on tooltip (Felix Mosheev) [`f50e102`](https://github.com/felixmosh/bull-board/commit/f50e1020ff499621f8205e5e5ffb72281dab5642)

### Dependency Updates
- bump hono in the npm_and_yarn group across 1 directory (#815) (@dependabot[bot]) [`10062d3`](https://github.com/felixmosh/bull-board/pull/815)

### Refactoring
- change queue actions confirm locale (Felix Mosheev) [`4a7873f`](https://github.com/felixmosh/bull-board/commit/4a7873f4b885c1b0ac4f2c5613cfbd429b8db4f2)

### [v5.21.6](https://github.com/felixmosh/bull-board/compare/v5.21.5...v5.21.6)

> 2024-09-14

### Dependency Updates
- bump semver (#814) (@dependabot[bot]) [`2cbba48`](https://github.com/felixmosh/bull-board/pull/814)

### Other Changes
- Center align logo image in header (#816) (Rachel Cherry) [`f5e1589`](https://github.com/felixmosh/bull-board/pull/816)
### [v5.21.5](https://github.com/felixmosh/bull-board/compare/v5.21.4...v5.21.5)

> 2024-09-11

### Bug Fixes
- encode jobId, closes #812 (Felix Mosheev) [`917f2a0`](https://github.com/felixmosh/bull-board/commit/917f2a061dd698ab163aa5e0b97129b18cf09142)

### Dependency Updates
- bump the npm_and_yarn group across 5 directories with 3 updates (#813) (@dependabot[bot]) [`cde34fa`](https://github.com/felixmosh/bull-board/pull/813)
- bump the npm_and_yarn group across 1 directory with 2 updates (#810) (@dependabot[bot]) [`e0422ca`](https://github.com/felixmosh/bull-board/pull/810)
- bump hono in the npm_and_yarn group across 1 directory (#809) (@dependabot[bot]) [`425383f`](https://github.com/felixmosh/bull-board/pull/809)
- bump the npm_and_yarn group across 4 directories with 1 update (#805) (@dependabot[bot]) [`a114142`](https://github.com/felixmosh/bull-board/pull/805)
- bump the npm_and_yarn group across 1 directory with 2 updates (#804) (@dependabot[bot]) [`2f616e7`](https://github.com/felixmosh/bull-board/pull/804)
- bump semver (#801) (@dependabot[bot]) [`c7c17f8`](https://github.com/felixmosh/bull-board/pull/801)
- bump the npm_and_yarn group across 7 directories with 6 updates (#800) (@dependabot[bot]) [`0f698a9`](https://github.com/felixmosh/bull-board/pull/800)
- bump braces in /examples/with-express-csrf (#795) (@dependabot[bot]) [`8842aca`](https://github.com/felixmosh/bull-board/pull/795)

### Other Changes
- Ease of use helpers for config led dynamic queue defs with compose wrapper. (#799) (Colin Jones) [`7b4444d`](https://github.com/felixmosh/bull-board/pull/799)
### [v5.21.4](https://github.com/felixmosh/bull-board/compare/v5.21.3...v5.21.4)

> 2024-08-13

### Other Changes
- adjust max jobs per page (#794) (Jaroslaw Weber) [`76bd4ce`](https://github.com/felixmosh/bull-board/pull/794)
### [v5.21.3](https://github.com/felixmosh/bull-board/compare/v5.21.2...v5.21.3)

> 2024-08-04

### Features
- allow overriding pollInterval value from server config, closes #789 (Felix Mosheev) [`9b1175a`](https://github.com/felixmosh/bull-board/commit/9b1175a8883aad828689a34e6b922a273ef98f1d)

### Dependency Updates
- bump braces in /examples/with-fastify-auth (#791) (@dependabot[bot]) [`e2b2ee9`](https://github.com/felixmosh/bull-board/pull/791)

### Other Changes
- Revert "marked polling-interval option to off and disabled other polling options if readonly mode is enabled (#790)" (Felix Mosheev) [`080636b`](https://github.com/felixmosh/bull-board/commit/080636bfcd111dba108c9957ae5f6280df2e47c6)
### [v5.21.2](https://github.com/felixmosh/bull-board/compare/v5.21.1...v5.21.2)

> 2024-08-04

### Dependency Updates
- bump braces from 3.0.2 to 3.0.3 in /examples/with-h3 (#786) (@dependabot[bot]) [`991175d`](https://github.com/felixmosh/bull-board/pull/786)

### Refactoring
- don't repeat the same value in multiple places. (Felix Mosheev) [`d96974c`](https://github.com/felixmosh/bull-board/commit/d96974cd50172901d553ed63a48e60bba52cf326)

### Other Changes
- marked polling-interval option to off and disabled other polling options if readonly mode is enabled (#790) (Abhijith Jb) [`61a5ac9`](https://github.com/felixmosh/bull-board/pull/790)
- marked polling-interval option to off and disabled other polling options if readonly mode is enabled (#790) (Abhijith Jb) [`61a5ac9`](https://github.com/felixmosh/bull-board/commit/61a5ac9423c0327e183d2daa259e3a0889c88755)
### [v5.21.1](https://github.com/felixmosh/bull-board/compare/v5.21.0...v5.21.1)

> 2024-07-18

### Bug Fixes
- remove limit when cleaning bullmq queue, closes #784 (Felix Mosheev) [`5343fa2`](https://github.com/felixmosh/bull-board/commit/5343fa28309f69fc0d34e141d7c8466b9efd2445)

### [v5.21.0](https://github.com/felixmosh/bull-board/compare/v5.20.5...v5.21.0)

> 2024-07-11

### Features
- add version link to GitHub release page (#783) (Diluka) [`7dbf508`](https://github.com/felixmosh/bull-board/pull/783)

### Dependency Updates
- bump braces from 3.0.2 to 3.0.3 (#781) (@dependabot[bot]) [`6172e9d`](https://github.com/felixmosh/bull-board/pull/781)

### Other Changes
- Update basic-auth.middleware.ts with bcrypt hashing (#782) (Vincenzo Domina) [`42ca519`](https://github.com/felixmosh/bull-board/pull/782)
### [v5.20.5](https://github.com/felixmosh/bull-board/compare/v5.20.4...v5.20.5)

> 2024-06-26

### Bug Fixes
- TS 5.5 ui errors (Felix Mosheev) [`478692f`](https://github.com/felixmosh/bull-board/commit/478692f45bb08aa8032cee7775d0200dac2c1a42)

### [v5.20.4](https://github.com/felixmosh/bull-board/compare/v5.20.3...v5.20.4)

> 2024-06-24

### Bug Fixes
- use staticRoute instead of staticPath 😅 (Felix Mosheev) [`75b7b6b`](https://github.com/felixmosh/bull-board/commit/75b7b6b30f3a4eb0c4be00a829e0b144e7d58ee9)

### [v5.20.3](https://github.com/felixmosh/bull-board/compare/v5.20.2...v5.20.3)

> 2024-06-24

### Features
- support hono v4 (#778) (Nihal Gonsalves) [`549364a`](https://github.com/felixmosh/bull-board/pull/778)

### Bug Fixes
- handle url paths without path.join since it uses OS path separator, closes #775 (Felix Mosheev) [`08f85c5`](https://github.com/felixmosh/bull-board/commit/08f85c55b62ea4779d4123a795678cc6cca70af5)

### Dependency Updates
- bump ws in /examples/with-nestjs-module (#777) (@dependabot[bot]) [`7fba0d8`](https://github.com/felixmosh/bull-board/pull/777)
- bump braces in /examples/with-nestjs-module (#776) (@dependabot[bot]) [`e30f0a4`](https://github.com/felixmosh/bull-board/pull/776)
- bump ws from 7.5.9 to 7.5.10 (#774) (@dependabot[bot]) [`44d7a89`](https://github.com/felixmosh/bull-board/pull/774)
- bump braces in /examples/with-nestjs (#773) (@dependabot[bot]) [`ceea1bd`](https://github.com/felixmosh/bull-board/pull/773)

### [v5.20.2](https://github.com/felixmosh/bull-board/compare/v5.20.1...v5.20.2)

> 2024-06-15

### Bug Fixes
- correctly calculate the circumference and offset of the progress citcle (#772) (Henry Stelle) [`320515b`](https://github.com/felixmosh/bull-board/pull/772)
- safely parse request body (#768) (Marc MacLeod) [`891c250`](https://github.com/felixmosh/bull-board/pull/768)

### [v5.20.1](https://github.com/felixmosh/bull-board/compare/v5.20.0...v5.20.1)

> 2024-06-06

### Bug Fixes
- types (Felix Mosheev) [`43fc196`](https://github.com/felixmosh/bull-board/commit/43fc196464cf0ac05bd699f0a39b5aa0c033724d)
- use proper path to bullMQAdapter file (#765) (Jacek Tomaszewski) [`53b4b7c`](https://github.com/felixmosh/bull-board/pull/765)

### Other Changes
- Revert "Revert "Hide bull routes from schema/openAPI generation (#762)"" (Felix Mosheev) [`8a98a1e`](https://github.com/felixmosh/bull-board/commit/8a98a1e37a00fa2b2d5c39391080966e2e6c61c9)
### [v5.20.0](https://github.com/felixmosh/bull-board/compare/v5.19.2...v5.20.0)

> 2024-06-05

### Features
- Add French language (#763) (Vincent Le Quec) [`1627949`](https://github.com/felixmosh/bull-board/pull/763)
- Add Async Configuration Support to NestJS Module (#760) (AljazOblonsek) [`479a190`](https://github.com/felixmosh/bull-board/pull/760)

### Other Changes
- Revert "Hide bull routes from schema/openAPI generation (#762)" (Felix Mosheev) [`fc7fd2b`](https://github.com/felixmosh/bull-board/commit/fc7fd2b86b88bdc230c9a7bb9f9844595a5de722)
- Hide bull routes from schema/openAPI generation (#762) (Bret Comnes) [`3568146`](https://github.com/felixmosh/bull-board/pull/762)
### [v5.19.2](https://github.com/felixmosh/bull-board/compare/v5.19.1...v5.19.2)

> 2024-05-30

### Bug Fixes
- update date-fns locale when language changes (Felix Mosheev) [`41c7af7`](https://github.com/felixmosh/bull-board/commit/41c7af777098ba7810474f17691948829c0a1fdf)
- job action tooltip is not shown (Felix Mosheev) [`07e1be9`](https://github.com/felixmosh/bull-board/commit/07e1be97a14bd16b3c22cbcb8dbd07c33d12e683)
- redis uptime is not correct & not localized, closes #758 (Felix Mosheev) [`bf7e356`](https://github.com/felixmosh/bull-board/commit/bf7e3566f4d6a526a3646b97ba059fbc65c3e772)

### [v5.19.1](https://github.com/felixmosh/bull-board/compare/v5.19.0...v5.19.1)

> 2024-05-29

### Bug Fixes
- don't read body for get requests, closes #757 (Felix Mosheev) [`c3129ca`](https://github.com/felixmosh/bull-board/commit/c3129caf89a63fc75badcd58e767adb3900b81a5)

### [v5.19.0](https://github.com/felixmosh/bull-board/compare/v5.18.3...v5.19.0)

> 2024-05-28

### Features
- use settings saved lang (Felix Mosheev) [`f303f2a`](https://github.com/felixmosh/bull-board/commit/f303f2ac347e8adeb44e1e45765b2b50150efa1b)

### Chores
- remove unused libs (#755) (Diluka) [`8856fb5`](https://github.com/felixmosh/bull-board/pull/755)

### Other Changes
- update i18n (#756) (Diluka) [`3c82378`](https://github.com/felixmosh/bull-board/pull/756)
### [v5.18.3](https://github.com/felixmosh/bull-board/compare/v5.18.2...v5.18.3)

> 2024-05-23

### Bug Fixes
- encode queue name in links, closes #750 (#752) (Felix Mosheev) [`cc42753`](https://github.com/felixmosh/bull-board/pull/752)
- encode queue name in links, closes #750 (#752) (Felix Mosheev) [`cc42753`](https://github.com/felixmosh/bull-board/commit/cc4275339a21c8fb601c308ef677955dbbd5a1a3)

### [v5.18.2](https://github.com/felixmosh/bull-board/compare/v5.18.1...v5.18.2)

> 2024-05-23

### Features
- custom job timeline date format (#745) (HitomaruKonpaku) [`41a1aad`](https://github.com/felixmosh/bull-board/pull/745)

### Refactoring
- extract react hook from function (Felix Mosheev) [`193a8af`](https://github.com/felixmosh/bull-board/commit/193a8af42acdf47a5fee579b904d25fbacd7cad6)

### Other Changes
- Update package.json (#751) (Dan Adler) [`5abca09`](https://github.com/felixmosh/bull-board/pull/751)
### [v5.18.1](https://github.com/felixmosh/bull-board/compare/v5.18.0...v5.18.1)

> 2024-05-22

### Other Changes
- (JobCard) Round Progress percent (Antoine Rousseau) [`124e0db`](https://github.com/felixmosh/bull-board/commit/124e0dbb264532b89200a34f1cd017251650b37b)
### [v5.18.0](https://github.com/felixmosh/bull-board/compare/v5.17.1...v5.18.0)

> 2024-05-22

### Features
- add new job to queue (Felix Mosheev) [`95bc661`](https://github.com/felixmosh/bull-board/commit/95bc66198f37e137a66e266a6fecd06b3f754765)
- add job modal (Diluka W) [`2f8fff5`](https://github.com/felixmosh/bull-board/commit/2f8fff532043219d6fcce9f653c55c9a0536b90c)

### Refactoring
- move job modal to queue dropdown actions (Felix Mosheev) [`1a1ffd0`](https://github.com/felixmosh/bull-board/commit/1a1ffd06d29a9bff31ed3279a5a78668edc9474a)

### Other Changes
- Add Job Modal (#744) (Diluka) [`bad7942`](https://github.com/felixmosh/bull-board/pull/744)
- bump ejs dependency in package.json (#748) (Shoham Ben Shitrit) [`12cd4bc`](https://github.com/felixmosh/bull-board/pull/748)
### [v5.17.1](https://github.com/felixmosh/bull-board/compare/v5.17.0...v5.17.1)

> 2024-05-07

### Bug Fixes
- return empty body in `HonoAdapter` when status is 204 (#736) (StevenH) [`c6ec347`](https://github.com/felixmosh/bull-board/pull/736)

### Dependency Updates
- bump ejs from 3.1.9 to 3.1.10 in /examples/with-hapi (#727) (@dependabot[bot]) [`fdd6b6e`](https://github.com/felixmosh/bull-board/pull/727)
- bump ejs from 3.1.7 to 3.1.10 in /examples/with-nestjs (#729) (@dependabot[bot]) [`7e57ac4`](https://github.com/felixmosh/bull-board/pull/729)
- bump ejs from 3.1.8 to 3.1.10 in /examples/with-fastify (#730) (@dependabot[bot]) [`11630bc`](https://github.com/felixmosh/bull-board/pull/730)
- bump ejs in /examples/with-fastify-auth (#732) (@dependabot[bot]) [`0eb6f0e`](https://github.com/felixmosh/bull-board/pull/732)
- bump ejs from 3.1.9 to 3.1.10 in /packages/h3 (#731) (@dependabot[bot]) [`3ccfbe6`](https://github.com/felixmosh/bull-board/pull/731)
- bump ejs from 3.1.9 to 3.1.10 (#728) (@dependabot[bot]) [`ac6b2a5`](https://github.com/felixmosh/bull-board/pull/728)
- bump ejs from 3.1.9 to 3.1.10 in /examples/with-hapi-auth (#726) (@dependabot[bot]) [`fae640c`](https://github.com/felixmosh/bull-board/pull/726)
- bump ejs from 3.1.8 to 3.1.10 in /examples/with-koa (#725) (@dependabot[bot]) [`e2ca2a9`](https://github.com/felixmosh/bull-board/pull/725)

### Other Changes
- Update README.md (#734) (Elis Vathi) [`9de3604`](https://github.com/felixmosh/bull-board/pull/734)
### [v5.17.0](https://github.com/felixmosh/bull-board/compare/v5.16.0...v5.17.0)

> 2024-05-01

### Features
- make bars clickable, closes #717 (Felix Mosheev) [`422c0cf`](https://github.com/felixmosh/bull-board/commit/422c0cfcce57c6d8c6a80abe3473cebb98c5dcb7)

### Bug Fixes
- make bull board title smaller, closes #724 (Felix Mosheev) [`d920e47`](https://github.com/felixmosh/bull-board/commit/d920e47c1e277fa5e3b35a3a802b41ff14776e09)

### Dependency Updates
- bump @hono/node-server from 1.4.1 to 1.10.1 (#720) (@dependabot[bot]) [`ab81c35`](https://github.com/felixmosh/bull-board/pull/720)

### Refactoring
- links uses URL object instead of string manipulations (Felix Mosheev) [`e05fd57`](https://github.com/felixmosh/bull-board/commit/e05fd57981b587a25a4ff22f3678e001e72e7bf9)

### [v5.16.0](https://github.com/felixmosh/bull-board/compare/v5.15.5...v5.16.0)

> 2024-04-18

### Features
- add processedOn to job card if set (#719) (Shane Lawrence (Rocket)) [`7a15759`](https://github.com/felixmosh/bull-board/pull/719)

### [v5.15.5](https://github.com/felixmosh/bull-board/compare/v5.15.4...v5.15.5)

> 2024-04-14

### Features
- add title on the progress bar (Felix Mosheev) [`760d146`](https://github.com/felixmosh/bull-board/commit/760d146fdfddb70d76a940c0e8436ede73f0376d)

### Bug Fixes
- z-index should be over the link (Felix Mosheev) [`f5eabcb`](https://github.com/felixmosh/bull-board/commit/f5eabcb1667547d02df9993db0d61a21006dabef)

### [v5.15.4](https://github.com/felixmosh/bull-board/compare/v5.15.3...v5.15.4)

> 2024-04-14

### Bug Fixes
- force showing small numbers, closes #716 (Felix Mosheev) [`0fe1d42`](https://github.com/felixmosh/bull-board/commit/0fe1d4249bf5f3bf98f1f0e0f08a1254250d59d6)

### [v5.15.3](https://github.com/felixmosh/bull-board/compare/v5.15.2...v5.15.3)

> 2024-03-28

### Bug Fixes
- get counts of all statuses, to be aligned with Bull (Felix Mosheev) [`5a71520`](https://github.com/felixmosh/bull-board/commit/5a715201eb51098d2a6fe4101c9ab873b2d54f84)

### Dependency Updates
- bump express from 4.18.2 to 4.19.2 (#711) (@dependabot[bot]) [`fc86644`](https://github.com/felixmosh/bull-board/pull/711)
- bump express in /examples/with-express-csrf (#710) (@dependabot[bot]) [`a2cb34f`](https://github.com/felixmosh/bull-board/pull/710)
- bump express, @bull-board/express, @nestjs/core, @nestjs/platform-express and @nestjs/testing (#709) (@dependabot[bot]) [`2e5bb52`](https://github.com/felixmosh/bull-board/pull/709)
- bump express in /examples/with-express-auth (#708) (@dependabot[bot]) [`997e00c`](https://github.com/felixmosh/bull-board/pull/708)
- bump express in /examples/with-multiple-instances (#707) (@dependabot[bot]) [`c616713`](https://github.com/felixmosh/bull-board/pull/707)
- bump express in /examples/with-express (#706) (@dependabot[bot]) [`ed966cb`](https://github.com/felixmosh/bull-board/pull/706)

### Refactoring
- extract common job manipulation to a function (Felix Mosheev) [`95f7cfa`](https://github.com/felixmosh/bull-board/commit/95f7cfa0f1e839150a5f0c9a07935a25900de518)

### Other Changes
- add flow endpoint (Felix Mosheev) [`811ec53`](https://github.com/felixmosh/bull-board/commit/811ec53b2005c2f5ea2c81d2eb70246687b9854a)
### [v5.15.2](https://github.com/felixmosh/bull-board/compare/v5.15.1...v5.15.2)

> 2024-03-24

### Features
- [NestJS] Fastify global prefix support (#704) (Nadim Basalamah) [`04f07b2`](https://github.com/felixmosh/bull-board/pull/704)

### Dependency Updates
- bump webpack-dev-middleware from 5.3.3 to 5.3.4 (#705) (@dependabot[bot]) [`626f9a0`](https://github.com/felixmosh/bull-board/pull/705)
- bump follow-redirects from 1.15.4 to 1.15.6 (#701) (@dependabot[bot]) [`7696ede`](https://github.com/felixmosh/bull-board/pull/701)

### Other Changes
- improved useActiveQueue to reduce prop depencency (#699) (Iván Yepes) [`1f7f3d0`](https://github.com/felixmosh/bull-board/pull/699)
### [v5.15.1](https://github.com/felixmosh/bull-board/compare/v5.15.0...v5.15.1)

> 2024-03-12

### Bug Fixes
- re-layout overflow content, closes #700 (Felix Mosheev) [`dd09f28`](https://github.com/felixmosh/bull-board/commit/dd09f28db51a39a6c174d130e6126c81ad2b31c7)

### [v5.15.0](https://github.com/felixmosh/bull-board/compare/v5.14.2...v5.15.0)

> 2024-03-11

### Bug Fixes
- align styles & remove unnecessary name prefix (Felix Mosheev) [`a98367a`](https://github.com/felixmosh/bull-board/commit/a98367ad5e28c3e53b650705dc8c83d118b07a2f)
- sync locales (Felix Mosheev) [`3e89a6b`](https://github.com/felixmosh/bull-board/commit/3e89a6bca5001c5e388a4f017b7ca47e5ab46acc)

### Other Changes
- show message under run time if delay has been changed (#688) (Emin Cavalic) [`133316f`](https://github.com/felixmosh/bull-board/pull/688)
- compactMode: add collapsible functionality + reog job card layout (#697) (Iván Yepes) [`3a0867d`](https://github.com/felixmosh/bull-board/pull/697)
### [v5.14.2](https://github.com/felixmosh/bull-board/compare/v5.14.1...v5.14.2)

> 2024-02-27

### Bug Fixes
- trigger the first request even when the polling in not set, closes #696 (Felix Mosheev) [`335efe2`](https://github.com/felixmosh/bull-board/commit/335efe26e5a6ad73da0f5bfcf5927292c514a656)

### Dependency Updates
- bump ip from 1.1.8 to 1.1.9 (#689) (@dependabot[bot]) [`0913468`](https://github.com/felixmosh/bull-board/pull/689)

### Other Changes
- Revert "compactMode: add collapsible functionality + reog job card layout (#687)" (Felix Mosheev) [`f00b584`](https://github.com/felixmosh/bull-board/commit/f00b58443338617f82223c155f1f57cb49d24a7e)
- compactMode: add collapsible functionality + reog job card layout (#687) (Iván Yepes) [`f3b3c2c`](https://github.com/felixmosh/bull-board/pull/687)
- Highlight to be a FunctionalComponent (#693) (Iván Yepes) [`37921dd`](https://github.com/felixmosh/bull-board/pull/693)
### [v5.14.1](https://github.com/felixmosh/bull-board/compare/v5.14.0...v5.14.1)

> 2024-02-14

### Other Changes
- Update package.json (#685) (Ttou) [`f782d30`](https://github.com/felixmosh/bull-board/pull/685)
- translate new option into brazilian portguese. (#679) (Diego Freire) [`430bd56`](https://github.com/felixmosh/bull-board/pull/679)
### [v5.14.0](https://github.com/felixmosh/bull-board/compare/v5.13.0...v5.14.0)

> 2024-01-25

### Dependency Updates
- bump @hono/node-server from 1.4.0 to 1.4.1 (#677) (@dependabot[bot]) [`9ef4342`](https://github.com/felixmosh/bull-board/pull/677)

### Other Changes
- add: sync-locales lib to make sure that all langs has translations (Felix Mosheev) [`594ca5b`](https://github.com/felixmosh/bull-board/commit/594ca5b5e4a8842b79c6dcad47960158d0bd89ef)
- Add default job tab setting (#676) (Yerlan) [`b2f3688`](https://github.com/felixmosh/bull-board/pull/676)
### [v5.13.0](https://github.com/felixmosh/bull-board/compare/v5.12.0...v5.13.0)

> 2024-01-11

### Other Changes
- Add H3 adapter (#669) (Eugen Istoc) [`eedbcc8`](https://github.com/felixmosh/bull-board/pull/669)
### [v5.12.0](https://github.com/felixmosh/bull-board/compare/v5.11.0...v5.12.0)

> 2024-01-11

### Features
- add copy to clipboard buttons (#673) (Paul Hagedorn) [`babcc64`](https://github.com/felixmosh/bull-board/pull/673)

### Bug Fixes
- copy line in logs not copies (Felix Mosheev) [`5ba551c`](https://github.com/felixmosh/bull-board/commit/5ba551c70e23aa6dae57e309410c233c081a49aa)

### Dependency Updates
- bump follow-redirects from 1.15.3 to 1.15.4 (#674) (@dependabot[bot]) [`ca405af`](https://github.com/felixmosh/bull-board/pull/674)

### [v5.11.0](https://github.com/felixmosh/bull-board/compare/v5.10.3...v5.11.0)

> 2024-01-07

### Features
- add hono adapter (#670) (Nihal Gonsalves) [`56a271c`](https://github.com/felixmosh/bull-board/pull/670)

### Bug Fixes
- remove --parallel from build command, it fails the CI (Felix Mosheev) [`a551101`](https://github.com/felixmosh/bull-board/commit/a551101523a9e23af0415b3b740aa76e7c6c3f81)

### Refactoring
- bump node version (Felix Mosheev) [`6b34765`](https://github.com/felixmosh/bull-board/commit/6b34765dbeca03fbe92f1ed761ba43d508b4b5b0)
- run build command in parallel (Felix Mosheev) [`3c0cfa5`](https://github.com/felixmosh/bull-board/commit/3c0cfa5dfd0e33794cc7e46bcd743ae17cf52c4e)

### [v5.10.3](https://github.com/felixmosh/bull-board/compare/v5.10.2...v5.10.3)

> 2024-01-03

### Bug Fixes
- remove old usage of QueueScheduler (Felix Mosheev) [`262ad47`](https://github.com/felixmosh/bull-board/commit/262ad477063ab7f83c9d1695a3e149080980ee0f)
- remove old usage of QueueScheduler (Felix Mosheev) [`b631a3c`](https://github.com/felixmosh/bull-board/commit/b631a3c2e6c8dccb4dea99f3a8f693275cce5940)
- translations (Felix Mosheev) [`9d44f70`](https://github.com/felixmosh/bull-board/commit/9d44f70a1fc33f648c429fa378cdc2aeec3ad89b)

### Dependency Updates
- bump msgpackr from 1.9.1 to 1.10.1 in /examples/with-nestjs (#664) (@dependabot[bot]) [`c30e5a0`](https://github.com/felixmosh/bull-board/pull/664)
- bump msgpackr in /examples/with-nestjs-module (#665) (@dependabot[bot]) [`32a3303`](https://github.com/felixmosh/bull-board/pull/665)
- bump msgpackr from 1.9.8 to 1.10.1 (#666) (@dependabot[bot]) [`20a3ba9`](https://github.com/felixmosh/bull-board/pull/666)
- bump msgpackr in /examples/with-fastify (#663) (@dependabot[bot]) [`7aa9768`](https://github.com/felixmosh/bull-board/pull/663)
- bump msgpackr from 1.8.5 to 1.10.1 in /examples/with-hapi (#661) (@dependabot[bot]) [`229d1b1`](https://github.com/felixmosh/bull-board/pull/661)
- bump msgpackr in /examples/with-hapi-auth (#662) (@dependabot[bot]) [`fd11915`](https://github.com/felixmosh/bull-board/pull/662)
- bump msgpackr in /examples/with-express-auth (#660) (@dependabot[bot]) [`8a9fda3`](https://github.com/felixmosh/bull-board/pull/660)
- bump msgpackr from 1.6.2 to 1.10.1 in /examples/with-koa (#659) (@dependabot[bot]) [`1df7406`](https://github.com/felixmosh/bull-board/pull/659)
- bump msgpackr in /examples/with-multiple-instances (#658) (@dependabot[bot]) [`189c30c`](https://github.com/felixmosh/bull-board/pull/658)
- bump msgpackr in /examples/with-express (#667) (@dependabot[bot]) [`e8ab598`](https://github.com/felixmosh/bull-board/pull/667)
- bump msgpackr in /examples/with-express-csrf (#668) (@dependabot[bot]) [`7799b16`](https://github.com/felixmosh/bull-board/pull/668)
- bump msgpackr in /examples/with-fastify-auth (#657) (@dependabot[bot]) [`a315a6e`](https://github.com/felixmosh/bull-board/pull/657)

### [v5.10.2](https://github.com/felixmosh/bull-board/compare/v5.10.1...v5.10.2)

> 2023-12-05

### Bug Fixes
- remove the strict need for express deps, closes #656 (Felix Mosheev) [`8a27924`](https://github.com/felixmosh/bull-board/commit/8a27924a4ab8b75691b1813f77662938a6d12c9d)

### Other Changes
- add an example with csrf token enabled (Felix Mosheev) [`a13e4d5`](https://github.com/felixmosh/bull-board/commit/a13e4d510d0fe298a6f45f9c242824bb12677536)
### [v5.10.1](https://github.com/felixmosh/bull-board/compare/v5.10.0...v5.10.1)

> 2023-11-29

### Bug Fixes
- align en locale lang to be full specified (en-US) (Felix Mosheev) [`3014f47`](https://github.com/felixmosh/bull-board/commit/3014f47ad3171ceea1ba7e18f32cc8898efd6368)

### Other Changes
- add locale pt-BR (#654) (Diego Freire) [`e06f3b5`](https://github.com/felixmosh/bull-board/pull/654)
### [v5.10.0](https://github.com/felixmosh/bull-board/compare/v5.9.2...v5.10.0)

> 2023-11-29

### Features
- add translation ability, #653 (Felix Mosheev) [`615daa4`](https://github.com/felixmosh/bull-board/commit/615daa4f156f1c14cf048c2f43db6f648e864e49)
- add bundle-analyzer (Felix Mosheev) [`de5350d`](https://github.com/felixmosh/bull-board/commit/de5350d85bc18002dd92c9cb5a0d3a014b8e40a9)

### Bug Fixes
- reduce bundle size (Felix Mosheev) [`396bf70`](https://github.com/felixmosh/bull-board/commit/396bf702a398d8e06d8b677ebcb5393f2ffbe11c)

### Dependency Updates
- bump axios from 0.26.1 to 1.6.0 (#644) (@dependabot[bot]) [`3d9ee8f`](https://github.com/felixmosh/bull-board/pull/644)

### [v5.9.2](https://github.com/felixmosh/bull-board/compare/v5.9.1...v5.9.2)

> 2023-11-24

### Other Changes
- Update QueueAdapterOptions typing (#652) (Alexis) [`b5ace07`](https://github.com/felixmosh/bull-board/pull/652)
- upgrade-express-ex: upgrade express example (#648) (Iván Yepes) [`37a618f`](https://github.com/felixmosh/bull-board/pull/648)
### [v5.9.1](https://github.com/felixmosh/bull-board/compare/v5.9.0...v5.9.1)

> 2023-10-17

### Dependency Updates
- bump @babel/traverse from 7.22.15 to 7.23.2 (#637) (@dependabot[bot]) [`8f30a87`](https://github.com/felixmosh/bull-board/pull/637)
- bump @babel/traverse in /examples/with-nestjs (#636) (@dependabot[bot]) [`3e45bb5`](https://github.com/felixmosh/bull-board/pull/636)
- bump @babel/traverse in /examples/with-nestjs-module (#635) (@dependabot[bot]) [`04af55b`](https://github.com/felixmosh/bull-board/pull/635)

### Other Changes
- Update readme (Felix Mosheev) [`7ce08ab`](https://github.com/felixmosh/bull-board/commit/7ce08abf4ea3525588306009344c5a6d21ce134d)
- Update README.md (#638) (Felix Mosheev) [`39a1333`](https://github.com/felixmosh/bull-board/pull/638)
### [v5.9.0](https://github.com/felixmosh/bull-board/compare/v5.8.4...v5.9.0)

> 2023-10-17

### Features
- add new statuses to overview page (Felix Mosheev) [`6a4b2ce`](https://github.com/felixmosh/bull-board/commit/6a4b2cecb299c70ccdcb2e25c4db299397dc4078)
- Improve progress bar layout (Felix Mosheev) [`8e5fe74`](https://github.com/felixmosh/bull-board/commit/8e5fe74ffea655258c1e87f4ca99381210453ad0)
- adjusted status names (#634) (Botelho31) [`f4787a7`](https://github.com/felixmosh/bull-board/pull/634)

### Dependency Updates
- bump postcss from 8.4.29 to 8.4.31 (#632) (@dependabot[bot]) [`b03c8a6`](https://github.com/felixmosh/bull-board/pull/632)

### Other Changes
- merge Status & Status_ext (Felix Mosheev) [`37e872b`](https://github.com/felixmosh/bull-board/commit/37e872bde4702fb13abee85777f89c24195646a8)
### [v5.8.4](https://github.com/felixmosh/bull-board/compare/v5.8.3...v5.8.4)

> 2023-09-19

### Bug Fixes
- bump deps to remove deprecation warnings, closes #628 (Felix Mosheev) [`2257f51`](https://github.com/felixmosh/bull-board/commit/2257f51ba949ca5c611d80777ed54924bfd5607e)

### [v5.8.3](https://github.com/felixmosh/bull-board/compare/v5.8.2...v5.8.3)

> 2023-09-14

### Features
- make ExpressAdapter fields protected (#625) (Julien Dubois) [`8b74f47`](https://github.com/felixmosh/bull-board/pull/625)

### [v5.8.2](https://github.com/felixmosh/bull-board/compare/v5.8.1...v5.8.2)

> 2023-09-13

### Features
- format lower than 5 seconds (#624) (@fer112233) [`ee6ede0`](https://github.com/felixmosh/bull-board/pull/624)

### [v5.8.1](https://github.com/felixmosh/bull-board/compare/v5.8.0...v5.8.1)

> 2023-09-05

### Other Changes
- Deps bump (Felix Mosheev) [`dc2078e`](https://github.com/felixmosh/bull-board/commit/dc2078ea0dfb33cde91a26febbf12069f4ec6f03)
### [v5.8.0](https://github.com/felixmosh/bull-board/compare/v5.7.2...v5.8.0)

> 2023-08-09

### Features
- align pages links to use a single point of truth (Felix Mosheev) [`e866635`](https://github.com/felixmosh/bull-board/commit/e86663583d695101921a4626d6793f43bc08b63f)

### Refactoring
- split useStore into several small hooks based on zustand stores (Felix Mosheev) [`76cd2b8`](https://github.com/felixmosh/bull-board/commit/76cd2b876897192f05144c5cd97a5ef24eff23e9)
- extract sticky header from jobPage & queuePage (Felix Mosheev) [`b185014`](https://github.com/felixmosh/bull-board/commit/b18501497e626951b1498a55fb983c64c6928943)

### Other Changes
- single job page view (#598) (james weber) [`91994c5`](https://github.com/felixmosh/bull-board/pull/598)
### [v5.7.2](https://github.com/felixmosh/bull-board/compare/v5.7.1...v5.7.2)

> 2023-08-08

### Other Changes
- Bump deps (Felix Mosheev) [`322a0ac`](https://github.com/felixmosh/bull-board/commit/322a0acae872e1ea5a18d3ff542e3078d973c254)
- small refactor (Felix Mosheev) [`4f06cac`](https://github.com/felixmosh/bull-board/commit/4f06caca470629b9c30f576706607cc70bf7a769)
### [v5.7.1](https://github.com/felixmosh/bull-board/compare/v5.7.0...v5.7.1)

> 2023-07-26

### Bug Fixes
- limit jobsPerPage to max length of 2 chars + use Math.min (Felix Mosheev) [`af96478`](https://github.com/felixmosh/bull-board/commit/af96478c7dba5d985f8a0f2e7f18c6974fc0b4c3)

### Other Changes
- improvement: Ensure jobs per page has a max of 50 (#613) (Taylor Clark) [`c3435dd`](https://github.com/felixmosh/bull-board/pull/613)
### [v5.7.0](https://github.com/felixmosh/bull-board/compare/v5.6.1...v5.7.0)

> 2023-07-20

### Dependency Updates
- bump word-wrap in /examples/with-nestjs (#611) (@dependabot[bot]) [`902bdb5`](https://github.com/felixmosh/bull-board/pull/611)
- bump word-wrap in /examples/with-nestjs-module (#610) (@dependabot[bot]) [`d07b650`](https://github.com/felixmosh/bull-board/pull/610)
- bump word-wrap from 1.2.3 to 1.2.4 (#609) (@dependabot[bot]) [`47864d2`](https://github.com/felixmosh/bull-board/pull/609)

### Refactoring
- use bullmq 4.6.0 promoteJobs if available (Felix Mosheev) [`e93e1c5`](https://github.com/felixmosh/bull-board/commit/e93e1c54c10953706bfc22638506bafb28e795cd)

### Other Changes
- Remove ioredis-mock usage (Felix Mosheev) [`741a7c2`](https://github.com/felixmosh/bull-board/commit/741a7c2048cbf8e3800cf1e96a391c30fb98d4a6)
- Bump deps (Felix Mosheev) [`fcd7fa4`](https://github.com/felixmosh/bull-board/commit/fcd7fa4858b2e057dc4a2ee9adfe62c03af8534e)
### [v5.6.1](https://github.com/felixmosh/bull-board/compare/v5.6.0...v5.6.1)

> 2023-07-17

### Bug Fixes
- Warning: Functions are not valid as a React child (Felix Mosheev) [`0141a99`](https://github.com/felixmosh/bull-board/commit/0141a9975072ba52132446e4804b20a7ff21014b)
- Hapi types changes (Felix Mosheev) [`b4994eb`](https://github.com/felixmosh/bull-board/commit/b4994eb2b5f2df7bc1cec639204344bba1f62ecc)

### Dependency Updates
- bump semver in /examples/with-express-auth (#606) (@dependabot[bot]) [`9f1e8ef`](https://github.com/felixmosh/bull-board/pull/606)
- bump semver in /examples/with-multiple-instances (#600) (@dependabot[bot]) [`b5df17e`](https://github.com/felixmosh/bull-board/pull/600)
- bump semver in /examples/with-nestjs-module (#604) (@dependabot[bot]) [`0b9000e`](https://github.com/felixmosh/bull-board/pull/604)
- bump semver from 6.3.0 to 6.3.1 in /examples/with-nestjs (#603) (@dependabot[bot]) [`3322f67`](https://github.com/felixmosh/bull-board/pull/603)
- bump semver in /examples/with-fastify-auth (#605) (@dependabot[bot]) [`5d6344f`](https://github.com/felixmosh/bull-board/pull/605)
- bump semver from 5.7.1 to 5.7.2 in /examples/with-koa (#601) (@dependabot[bot]) [`b4ae6fc`](https://github.com/felixmosh/bull-board/pull/601)
- bump semver from 6.3.0 to 6.3.1 in /examples/with-express (#602) (@dependabot[bot]) [`b42555c`](https://github.com/felixmosh/bull-board/pull/602)
- bump semver from 5.7.1 to 5.7.2 (#599) (@dependabot[bot]) [`36efd3e`](https://github.com/felixmosh/bull-board/pull/599)

### Other Changes
- Bump deps (Felix Mosheev) [`997c6d5`](https://github.com/felixmosh/bull-board/commit/997c6d527dc4ff505cdb98f81e23ceb1ebeb22bd)
### [v5.6.0](https://github.com/felixmosh/bull-board/compare/v5.5.3...v5.6.0)

> 2023-06-26

### Dependency Updates
- bump semver from 7.3.7 to 7.5.3 in /examples/with-fastify (#595) (@dependabot[bot]) [`b0dc77f`](https://github.com/felixmosh/bull-board/pull/595)
- bump semver from 7.3.8 to 7.5.3 in /examples/with-hapi-auth (#594) (@dependabot[bot]) [`1776a7f`](https://github.com/felixmosh/bull-board/pull/594)
- bump semver from 7.3.8 to 7.5.3 in /examples/with-hapi (#593) (@dependabot[bot]) [`7644865`](https://github.com/felixmosh/bull-board/pull/593)

### Other Changes
- Add promote all actions to delayed queues (#596) (Abdulmateen Tairu) [`833ca7c`](https://github.com/felixmosh/bull-board/pull/596)
### [v5.5.3](https://github.com/felixmosh/bull-board/compare/v5.5.2...v5.5.3)

> 2023-06-23

### Bug Fixes
- toggle global fullscreen, closes #589 (Felix Mosheev) [`b00bb29`](https://github.com/felixmosh/bull-board/commit/b00bb29a01407a029ee66a491eb5a97e19805fb5)

### [v5.5.2](https://github.com/felixmosh/bull-board/compare/v5.5.1...v5.5.2)

> 2023-06-23

### Other Changes
- Update typescript-eslint to support decorators (Felix Mosheev) [`b26c6f2`](https://github.com/felixmosh/bull-board/commit/b26c6f2340d40b34c608df3b6fc9bebab13d1379)
- [NestJS] Global prefix support (#592) (Dennis Snijder) [`aec2276`](https://github.com/felixmosh/bull-board/pull/592)
### [v5.5.1](https://github.com/felixmosh/bull-board/compare/v5.5.0...v5.5.1)

> 2023-06-19

### Other Changes
- Update yarn.lock (Felix Mosheev) [`2b6cbc9`](https://github.com/felixmosh/bull-board/commit/2b6cbc97d3328c8c4caab8a3186da6f616f22dc1)
- NestJS dependency updates, dropped support for NestJS 8 (#588) (Dennis Snijder) [`827aa8f`](https://github.com/felixmosh/bull-board/pull/588)
### [v5.5.0](https://github.com/felixmosh/bull-board/compare/v5.4.0...v5.5.0)

> 2023-06-18

### Features
- Allow changing favicon paths (#586) (Mr. Goferito) [`8661f45`](https://github.com/felixmosh/bull-board/pull/586)

### [v5.4.0](https://github.com/felixmosh/bull-board/compare/v5.3.1...v5.4.0)

> 2023-06-16

### Features
- sync title attribute with board title, closes #584 (Felix Mosheev) [`00a122e`](https://github.com/felixmosh/bull-board/commit/00a122e45c88ff986b5d7dcf01d481a9eb937672)

### Bug Fixes
- fix readme example, closes #585 (Felix Mosheev) [`614cd03`](https://github.com/felixmosh/bull-board/commit/614cd03fe4c9107205bdb3eca1cb9cb62a49d0a1)

### Other Changes
- Package update for the NestJS example, added correct link to the Readme for the example with nestjs-module (#581) (Dennis Snijder) [`338f47b`](https://github.com/felixmosh/bull-board/pull/581)
- Update README.md (#580) (Felix Mosheev) [`1ad9618`](https://github.com/felixmosh/bull-board/pull/580)
### [v5.3.1](https://github.com/felixmosh/bull-board/compare/v5.3.0...v5.3.1)

> 2023-06-13

### Other Changes
- set publish as public on nestjs module (Felix Mosheev) [`688fceb`](https://github.com/felixmosh/bull-board/commit/688fceb9278f60fd53ccb63ed901bbb23995084a)
### [v5.3.0](https://github.com/felixmosh/bull-board/compare/v5.2.1...v5.3.0)

> 2023-06-13

### Other Changes
- Add Dennis Snijder as a contributor (Felix Mosheev) [`13292aa`](https://github.com/felixmosh/bull-board/commit/13292aacf24a4ffbcf04da9666a896bb2d5f64ac)
- NestJS package (#579) (Dennis Snijder) [`60d7660`](https://github.com/felixmosh/bull-board/pull/579)
### [v5.2.1](https://github.com/felixmosh/bull-board/compare/v5.2.0...v5.2.1)

> 2023-06-06

### Features
- make queue card clickable, closes #577 (Felix Mosheev) [`5cc1446`](https://github.com/felixmosh/bull-board/commit/5cc1446041174f2ca7ff51bd8aa9447cfc552b33)

### [v5.2.0](https://github.com/felixmosh/bull-board/compare/v5.1.2...v5.2.0)

> 2023-05-16

### Features
- animate queue stats progress bar (Felix Mosheev) [`1590a83`](https://github.com/felixmosh/bull-board/commit/1590a831f9d3ccf962a9b6fa8f54b8e17f003d72)

### Bug Fixes
- add a new options config to setup uiBasePath by the user, closes #570 (Felix Mosheev) [`73f2ccc`](https://github.com/felixmosh/bull-board/commit/73f2ccc16b63160516e0a2376d608902fbf316b5)

### Dependency Updates
- bump vm2 from 3.9.17 to 3.9.18 (#571) (@dependabot[bot]) [`d05c4f9`](https://github.com/felixmosh/bull-board/pull/571)

### Other Changes
- Add Nest.js example to README.md (Felix Mosheev) [`cfdaf85`](https://github.com/felixmosh/bull-board/commit/cfdaf857a835326447c34ee2ccf18bdf2fece45d)
- Adds example with NestJS (#569) (Grégoire Lodi) [`250e7c1`](https://github.com/felixmosh/bull-board/pull/569)
### [v5.1.2](https://github.com/felixmosh/bull-board/compare/v5.1.1...v5.1.2)

> 2023-04-30

### Other Changes
- Add @bull-board/ui as peerDep of @bull-board/api (#565) (JasonMan34) [`cb894d4`](https://github.com/felixmosh/bull-board/pull/565)
### [v5.1.1](https://github.com/felixmosh/bull-board/compare/v5.1.0...v5.1.1)

> 2023-04-23

### Features
- make queue title as a link (Felix Mosheev) [`945d35a`](https://github.com/felixmosh/bull-board/commit/945d35ad6adf69aa8fa247e3198d2f6d43bc876d)

### [v5.1.0](https://github.com/felixmosh/bull-board/compare/v5.0.1...v5.1.0)

> 2023-04-23

### Features
- Dashboard page with queue stats (#561) (Felix Mosheev) [`891a527`](https://github.com/felixmosh/bull-board/pull/561)

### Dependency Updates
- bump vm2 from 3.9.16 to 3.9.17 (#558) (@dependabot[bot]) [`abdf82a`](https://github.com/felixmosh/bull-board/pull/558)

### Other Changes
- Improve NPM package descriptions (Felix Mosheev) [`724f519`](https://github.com/felixmosh/bull-board/commit/724f519108312768ec6db6708f680b7aa7744be6)
### [v5.0.1](https://github.com/felixmosh/bull-board/compare/v5.0.0...v5.0.1)

> 2023-04-18

### Dependency Updates
- bump vm2 from 3.9.15 to 3.9.16 (#557) (@dependabot[bot]) [`012fd1c`](https://github.com/felixmosh/bull-board/pull/557)
- bump vm2 from 3.9.12 to 3.9.15 (#556) (@dependabot[bot]) [`14b69da`](https://github.com/felixmosh/bull-board/pull/556)
- bump @sideway/formula from 3.0.0 to 3.0.1 (#548) (@dependabot[bot]) [`9a25f13`](https://github.com/felixmosh/bull-board/pull/548)
- bump webpack from 5.75.0 to 5.76.0 (#547) (@dependabot[bot]) [`c6a1efc`](https://github.com/felixmosh/bull-board/pull/547)

### Other Changes
- Bump Hapi with auth example (Felix Mosheev) [`57c331b`](https://github.com/felixmosh/bull-board/commit/57c331bdbafb8063b4de53b6ca8db92e38c391ea)
- Bump Hapi example (Felix Mosheev) [`2df15b1`](https://github.com/felixmosh/bull-board/commit/2df15b14f0756f72b7806b366c6304119ccccd8b)
- Bump fastify example (Felix Mosheev) [`82a0203`](https://github.com/felixmosh/bull-board/commit/82a0203b42dc055597a5321e687603f314374f37)
## [v5.0.0](https://github.com/felixmosh/bull-board/compare/v4.12.2...v5.0.0)

> 2023-03-08

### Other Changes
- Revert "Re-Export api functions in server adapters (#501)" due to #546 (Felix Mosheev) [`0f69f47`](https://github.com/felixmosh/bull-board/commit/0f69f47c05fd464b79c6ba306759cabc6a92cfaf)
### [v4.12.2](https://github.com/felixmosh/bull-board/compare/v4.12.1...v4.12.2)

> 2023-03-07

### Bug Fixes
- use job's delay attribute to reflect changes in delay (via `changeDelay`), closes #544 (#545) (Felix Mosheev) [`7c4fa33`](https://github.com/felixmosh/bull-board/pull/545)
- use job's delay attribute to reflect changes in delay (via `changeDelay`), closes #544 (#545) (Felix Mosheev) [`7c4fa33`](https://github.com/felixmosh/bull-board/commit/7c4fa330d9a4ec73785e3814907e38291fd0604c)

### [v4.12.1](https://github.com/felixmosh/bull-board/compare/v4.12.0...v4.12.1)

> 2023-02-17

### Bug Fixes
- web-work path calculated wrongly (Felix Mosheev) [`904475a`](https://github.com/felixmosh/bull-board/commit/904475a862e449a9f60d9cd5dbc7d68aebdae2f2)

### [v4.12.0](https://github.com/felixmosh/bull-board/compare/v4.11.3...v4.12.0)

> 2023-02-16

### Features
- load highlight to webworker if available (Felix Mosheev) [`eb92f12`](https://github.com/felixmosh/bull-board/commit/eb92f1215c3c312cbbf166693c49763b900eea1f)
- allow to collapse job's data/options/error, closes #529 (#539) (Felix Mosheev) [`4154258`](https://github.com/felixmosh/bull-board/pull/539)
- allow to collapse job's data/options/error, closes #529 (#539) (Felix Mosheev) [`4154258`](https://github.com/felixmosh/bull-board/commit/41542585332d07d41f50a8a08f410a42f3064a81)

### [v4.11.3](https://github.com/felixmosh/bull-board/compare/v4.11.2...v4.11.3)

> 2023-02-16

### [v4.11.2](https://github.com/felixmosh/bull-board/compare/v4.11.1...v4.11.2)

> 2023-02-16

### Bug Fixes
- make log list marker adjusted to number of log items, closes #537 (#538) (Felix Mosheev) [`644e267`](https://github.com/felixmosh/bull-board/pull/538)
- make log list marker adjusted to number of log items, closes #537 (#538) (Felix Mosheev) [`644e267`](https://github.com/felixmosh/bull-board/commit/644e267f893a62d2ac611a387275a7794165442e)

### Dependency Updates
- bump cacheable-request from 10.2.3 to 10.2.7 (#534) (@dependabot[bot]) [`298b461`](https://github.com/felixmosh/bull-board/pull/534)

### Other Changes
- Update README.md (Felix Mosheev) [`92e7f29`](https://github.com/felixmosh/bull-board/commit/92e7f29caf4ac4a5da3404c1960a7afab031b97a)
### [v4.11.1](https://github.com/felixmosh/bull-board/compare/v4.11.0...v4.11.1)

> 2023-02-07

### Bug Fixes
- incorrect value of job name when job name is undefined (#532) (Cody Tseng) [`9df98f7`](https://github.com/felixmosh/bull-board/pull/532)

### Dependency Updates
- bump http-cache-semantics in /examples/with-fastify-auth (#531) (@dependabot[bot]) [`548d2df`](https://github.com/felixmosh/bull-board/pull/531)
- bump http-cache-semantics from 4.1.0 to 4.1.1 (#530) (@dependabot[bot]) [`9c17cec`](https://github.com/felixmosh/bull-board/pull/530)
- bump cookiejar from 2.1.3 to 2.1.4 (#528) (@dependabot[bot]) [`06a1c98`](https://github.com/felixmosh/bull-board/pull/528)

### Other Changes
- Remove redis-mock from dev deps (Felix Mosheev) [`5aa901c`](https://github.com/felixmosh/bull-board/commit/5aa901c012360fcbd19cbbfb3e1f394bac3b3551)
### [v4.11.0](https://github.com/felixmosh/bull-board/compare/v4.10.2...v4.11.0)

> 2023-01-22

### Features
- add custom links dropdown, closes #520 (#524) (Felix Mosheev) [`07370bf`](https://github.com/felixmosh/bull-board/pull/524)
- add custom links dropdown, closes #520 (#524) (Felix Mosheev) [`07370bf`](https://github.com/felixmosh/bull-board/commit/07370bf6d992823d7c60e48a0e4e5ec30933c5e8)

### Other Changes
- Update README.md (Felix Mosheev) [`98327b6`](https://github.com/felixmosh/bull-board/commit/98327b6275c15157dfd371dbc1af2563d1725e20)
- Update README.md (Felix Mosheev) [`fd3e541`](https://github.com/felixmosh/bull-board/commit/fd3e541a9fc8dd0047a59bbc16c7df7a44835be2)
- Update README.md (Felix Mosheev) [`20954ad`](https://github.com/felixmosh/bull-board/commit/20954ade4b38d55b54ab983fcc2fd974d36b9345)
### [v4.10.2](https://github.com/felixmosh/bull-board/compare/v4.10.1...v4.10.2)

> 2023-01-12

### Bug Fixes
- Handle a case where there is no title, render headerActions always at the end (Felix Mosheev) [`12cd64b`](https://github.com/felixmosh/bull-board/commit/12cd64beca19d670c9256d1565a7aec20c5c7981)

### Dependency Updates
- bump luxon in /examples/with-multiple-instances (#517) (@dependabot[bot]) [`231a524`](https://github.com/felixmosh/bull-board/pull/517)
- bump luxon from 1.28.0 to 1.28.1 in /examples/with-hapi (#516) (@dependabot[bot]) [`6debe6a`](https://github.com/felixmosh/bull-board/pull/516)
- bump luxon in /examples/with-hapi-auth (#515) (@dependabot[bot]) [`a2e9be4`](https://github.com/felixmosh/bull-board/pull/515)
- bump luxon in /examples/with-fastify-auth (#514) (@dependabot[bot]) [`5e2913b`](https://github.com/felixmosh/bull-board/pull/514)
- bump luxon from 1.28.0 to 1.28.1 in /examples/with-express (#518) (@dependabot[bot]) [`2c08db4`](https://github.com/felixmosh/bull-board/pull/518)
- bump luxon from 1.28.0 to 1.28.1 in /examples/with-fastify (#519) (@dependabot[bot]) [`f684644`](https://github.com/felixmosh/bull-board/pull/519)
- bump luxon from 3.0.1 to 3.2.1 in /examples/with-koa (#511) (@dependabot[bot]) [`1c68750`](https://github.com/felixmosh/bull-board/pull/511)
- bump luxon in /examples/with-express-auth (#513) (@dependabot[bot]) [`88f292e`](https://github.com/felixmosh/bull-board/pull/513)
- bump luxon from 3.1.1 to 3.2.1 (#512) (@dependabot[bot]) [`9e18838`](https://github.com/felixmosh/bull-board/pull/512)

### [v4.10.1](https://github.com/felixmosh/bull-board/compare/v4.10.0...v4.10.1)

> 2023-01-04

### Bug Fixes
- remove allowCompletedRetries from public option interface (Felix Mosheev) [`c96658f`](https://github.com/felixmosh/bull-board/commit/c96658f3cf9e4c07adcfd5e259a0360e596a83e7)

### Dependency Updates
- bump json5 from 2.2.1 to 2.2.3 (#508) (@dependabot[bot]) [`139fcd4`](https://github.com/felixmosh/bull-board/pull/508)

### Other Changes
- Add doc for all available options (Felix Mosheev) [`e88c6fa`](https://github.com/felixmosh/bull-board/commit/e88c6fa867812e5d0001711e0fe4dcd96838f28f)
- Remove dependency on deprecated @types/bull (Felix Mosheev) [`d41480b`](https://github.com/felixmosh/bull-board/commit/d41480bcf7eb72157128abcc9ac24ff7026c8398)
### [v4.10.0](https://github.com/felixmosh/bull-board/compare/v4.9.0...v4.10.0)

> 2023-01-01

### Features
- Allow retrying completed jobs when using BullMQ (#507) (@nezu) [`dd7e3eb`](https://github.com/felixmosh/bull-board/pull/507)

### Other Changes
- Simplify clean all functionality (Felix Mosheev) [`2ac5963`](https://github.com/felixmosh/bull-board/commit/2ac59638fc87fe72e14dbac7c2c65065ee42cd41)
- Simplify retry all functionality (Felix Mosheev) [`fec2d72`](https://github.com/felixmosh/bull-board/commit/fec2d72da811972f256f68e3e21f895dd7442b4b)
- Create FUNDING.yml (Felix Mosheev) [`d5e1399`](https://github.com/felixmosh/bull-board/commit/d5e1399f5125b034477e62d74ab7b18a6f5bca3a)
### [v4.9.0](https://github.com/felixmosh/bull-board/compare/v4.8.0...v4.9.0)

> 2022-12-15

### Features
- Allow to pass uiConfig from server config to client. (#504) (Felix Mosheev) [`afcea5d`](https://github.com/felixmosh/bull-board/pull/504)
- Allow to pass uiConfig from server config to client. (#504) (Felix Mosheev) [`afcea5d`](https://github.com/felixmosh/bull-board/commit/afcea5d9e1c6b7e62ac571e693425f41c4114aad)

### [v4.8.0](https://github.com/felixmosh/bull-board/compare/v4.7.0...v4.8.0)

> 2022-12-05

### Other Changes
- Re-Export api functions in server adapters (#501) (Markus Machatschek) [`d3dddbb`](https://github.com/felixmosh/bull-board/pull/501)
### [v4.7.0](https://github.com/felixmosh/bull-board/compare/v4.6.4...v4.7.0)

> 2022-12-04

### Dependency Updates
- bump fastify from 4.8.1 to 4.10.2 in /examples/with-fastify (#488) (@dependabot[bot]) [`24eb53d`](https://github.com/felixmosh/bull-board/pull/488)
- bump minimatch in /examples/with-express (#494) (@dependabot[bot]) [`f56684b`](https://github.com/felixmosh/bull-board/pull/494)
- bump minimatch in /examples/with-fastify-auth (#495) (@dependabot[bot]) [`e694cc2`](https://github.com/felixmosh/bull-board/pull/495)
- bump minimatch in /examples/with-fastify (#496) (@dependabot[bot]) [`5c05d36`](https://github.com/felixmosh/bull-board/pull/496)
- bump minimatch in /examples/with-express-auth (#497) (@dependabot[bot]) [`6a551f0`](https://github.com/felixmosh/bull-board/pull/497)
- bump decode-uri-component from 0.2.0 to 0.2.2 (#498) (@dependabot[bot]) [`b9f00c8`](https://github.com/felixmosh/bull-board/pull/498)
- bump fastify from 4.8.1 to 4.10.2 (#490) (@dependabot[bot]) [`a657053`](https://github.com/felixmosh/bull-board/pull/490)
- bump fastify in /examples/with-fastify-auth (#489) (@dependabot[bot]) [`9f388c3`](https://github.com/felixmosh/bull-board/pull/489)
- bump loader-utils from 2.0.3 to 2.0.4 (#487) (@dependabot[bot]) [`ea6326d`](https://github.com/felixmosh/bull-board/pull/487)

### Other Changes
- Bump deps (Felix Mosheev) [`0e81868`](https://github.com/felixmosh/bull-board/commit/0e8186819ca75579df18450d63673f8b112656dd)
- Revert "Bump deps" (Felix Mosheev) [`96726bf`](https://github.com/felixmosh/bull-board/commit/96726bf712397c9bfaa21be18365e4bba5086fa5)
- Bump deps (Felix Mosheev) [`c457b1c`](https://github.com/felixmosh/bull-board/commit/c457b1c907d2cd102c1e440c6c9f73f2b491d734)
- Add "empty queue" action (#493) (Adam Klein) [`bd59b54`](https://github.com/felixmosh/bull-board/pull/493)
### [v4.6.4](https://github.com/felixmosh/bull-board/compare/v4.6.3...v4.6.4)

> 2022-11-14

### Bug Fixes
- search input style are affected by global input styles (#484) (Felix Mosheev) [`fd15dc4`](https://github.com/felixmosh/bull-board/pull/484)

### Dependency Updates
- bump loader-utils from 2.0.2 to 2.0.3 (#482) (@dependabot[bot]) [`ddc71d6`](https://github.com/felixmosh/bull-board/pull/482)

### [v4.6.3](https://github.com/felixmosh/bull-board/compare/v4.6.2...v4.6.3)

> 2022-11-08

### Other Changes
- Fixed issue with fastify-compress (#481) (Sandro Caseiro) [`fbaaafb`](https://github.com/felixmosh/bull-board/pull/481)
### [v4.6.2](https://github.com/felixmosh/bull-board/compare/v4.6.1...v4.6.2)

> 2022-11-02

### Bug Fixes
- input field styles (Felix Mosheev) [`5ee91f4`](https://github.com/felixmosh/bull-board/commit/5ee91f4c82afe9a71194446741cf45372f5d03fc)

### [v4.6.1](https://github.com/felixmosh/bull-board/compare/v4.6.0...v4.6.1)

> 2022-10-25

### Bug Fixes
- add missing scrolling behavior (#477) (@camiaei) [`77226d5`](https://github.com/felixmosh/bull-board/pull/477)

### Refactoring
- improve job logs styles (Felix Mosheev) [`68ae166`](https://github.com/felixmosh/bull-board/commit/68ae16605c3ba5bfe70bbd96331e7447a2182963)

### [v4.6.0](https://github.com/felixmosh/bull-board/compare/v4.5.0...v4.6.0)

> 2022-10-17

### Features
- Log tab enhancements  (#458) (Sal) [`c3e8419`](https://github.com/felixmosh/bull-board/pull/458)

### Bug Fixes
- Fix layering (Felix Mosheev) [`76d43a4`](https://github.com/felixmosh/bull-board/commit/76d43a41dce5cb91f97e0d517f4463659bb5e742)

### Other Changes
- Fix layering (Felix Mosheev) [`76d43a4`](https://github.com/felixmosh/bull-board/commit/76d43a41dce5cb91f97e0d517f4463659bb5e742)
- Update screenshots images (Felix Mosheev) [`0956b4f`](https://github.com/felixmosh/bull-board/commit/0956b4f4a44f81b78da05fd373b8b1f867beea61)
- Update screen shots (Felix Mosheev) [`455e507`](https://github.com/felixmosh/bull-board/commit/455e507c20f1c90c3ed2d9372ff599ec61705895)
### [v4.5.0](https://github.com/felixmosh/bull-board/compare/v4.4.0...v4.5.0)

> 2022-10-12

### Dependency Updates
- bump fastify from 4.3.0 to 4.8.1 in /examples/with-fastify (@dependabot[bot]) [`0dece90`](https://github.com/felixmosh/bull-board/commit/0dece90a13600bb1ab6cd3784c49153914f9ce05)
- bump fastify in /examples/with-fastify-auth (@dependabot[bot]) [`f4d94f8`](https://github.com/felixmosh/bull-board/commit/f4d94f82c32ef6d76e7e35c01471488a2774e43b)
- bump fastify from 4.5.3 to 4.8.1 (@dependabot[bot]) [`210e2b7`](https://github.com/felixmosh/bull-board/commit/210e2b7f7cc91c9c38bdffc57426bad50037543d)

### [v4.4.0](https://github.com/felixmosh/bull-board/compare/v4.3.2...v4.4.0)

> 2022-10-06

### Other Changes
- Allow to customize mount point (Felix Mosheev) [`c4c4bfa`](https://github.com/felixmosh/bull-board/commit/c4c4bfa4da25be0d6ddf75580805e8b7a35beadb)
### [v4.3.2](https://github.com/felixmosh/bull-board/compare/v4.3.1...v4.3.2)

> 2022-10-02

### Bug Fixes
- make search case-insensitive. (Felix Mosheev) [`48d10da`](https://github.com/felixmosh/bull-board/commit/48d10da73ae1c8a4c370918391107964d0d1bb07)

### [v4.3.1](https://github.com/felixmosh/bull-board/compare/v4.3.0...v4.3.1)

> 2022-09-14

### Features
- Make queue search insensitive, closes #449 (Felix Mosheev) [`b5a42b5`](https://github.com/felixmosh/bull-board/commit/b5a42b5bdaf6be8c16021d0a86172c55bac2a271)

### [v4.3.0](https://github.com/felixmosh/bull-board/compare/v4.2.2...v4.3.0)

> 2022-09-13

### Bug Fixes
- deprecation warning of bullmq (Felix Mosheev) [`1d801ea`](https://github.com/felixmosh/bull-board/commit/1d801ead65af06eb001114b995b03ece1f7248e4)

### Other Changes
- Bump deps (Felix Mosheev) [`719fb06`](https://github.com/felixmosh/bull-board/commit/719fb068760519ff56898b1c6db584b86f72ffc3)
- Update jest version (Felix Mosheev) [`3045d93`](https://github.com/felixmosh/bull-board/commit/3045d93a0d5478f4eca8c1c9956c60518e67f7d6)
### [v4.2.2](https://github.com/felixmosh/bull-board/compare/v4.2.1...v4.2.2)

> 2022-08-04

### Bug Fixes
- handle async chunks properly (Felix Mosheev) [`13111d6`](https://github.com/felixmosh/bull-board/commit/13111d6c618970a3f5cd9c4ce6232d00fd82b03e)

### [v4.2.1](https://github.com/felixmosh/bull-board/compare/v4.2.0...v4.2.1)

> 2022-08-03

### Other Changes
- Remove old styles (Felix Mosheev) [`d89fb8b`](https://github.com/felixmosh/bull-board/commit/d89fb8b327c214d5990514a082199edf73dc939f)
### [v4.2.0](https://github.com/felixmosh/bull-board/compare/v4.1.1...v4.2.0)

> 2022-08-03

### Other Changes
- Extract redis stats into modal (Felix Mosheev) [`51acb2d`](https://github.com/felixmosh/bull-board/commit/51acb2dee183000e0b58ba243847b9171061b106)
- Make example work for dev by default (Felix Mosheev) [`a26418b`](https://github.com/felixmosh/bull-board/commit/a26418bd1c86f25b6e69aa3f3921042c0eb9cef2)
- Update README.md (Felix Mosheev) [`657f2d5`](https://github.com/felixmosh/bull-board/commit/657f2d528f422b9d6956bbad9d19cd81fcfd4b9b)
### [v4.1.1](https://github.com/felixmosh/bull-board/compare/v4.1.0...v4.1.1)

> 2022-07-28

### Features
- update radix-ui to latest (Felix Mosheev) [`62a6eac`](https://github.com/felixmosh/bull-board/commit/62a6eac8963477b6cb27d5f99af202cc15780741)

### Bug Fixes
- restore selected status on reload from the url (Felix Mosheev) [`2e3c432`](https://github.com/felixmosh/bull-board/commit/2e3c432435205e71ddf7a4f52f43c4a47ec5cd3f)

### Other Changes
- Improve confirm modal animation (Felix Mosheev) [`732117e`](https://github.com/felixmosh/bull-board/commit/732117e3a43b4949f57ccd141420d0dbe48f9ee5)
### [v4.1.0](https://github.com/felixmosh/bull-board/compare/v4.0.1...v4.1.0)

> 2022-07-28

### Features
- add queue description option and show the queue name on the board. (Felix Mosheev) [`91f03fb`](https://github.com/felixmosh/bull-board/commit/91f03fb4407a4c1fde74c8c5a9f76d88184f1a48)

### Dependency Updates
- bump parse-url from 6.0.0 to 6.0.2 (@dependabot[bot]) [`52a6853`](https://github.com/felixmosh/bull-board/commit/52a68533a73abf9e9cdfab0151bab487fff35243)
- bump terser from 5.12.1 to 5.14.2 (@dependabot[bot]) [`9ba808d`](https://github.com/felixmosh/bull-board/commit/9ba808d2de84b60f9473cfa7f506d8e6975579b0)

### [v4.0.1](https://github.com/felixmosh/bull-board/compare/v4.0.0...v4.0.1)

> 2022-07-14

### Other Changes
- Optional chain queue find (Theo Ilie) [`b68cd36`](https://github.com/felixmosh/bull-board/commit/b68cd360d2cb34a75d2aba511d51ccb10c60f124)
## [v4.0.0](https://github.com/felixmosh/bull-board/compare/v3.11.1...v4.0.0)

> 2022-06-12

### Chores
- upgrade to fastify 4 (Kevin Grüneberg) [`1007e5d`](https://github.com/felixmosh/bull-board/commit/1007e5da6257b2eede7d824feca295f44019aa45)

### Other Changes
- Create codeql-analysis.yml (Felix Mosheev) [`97e2fc8`](https://github.com/felixmosh/bull-board/commit/97e2fc8980b7618562e25ddca012909bb65b311b)
- Update README.md (Felix Mosheev) [`701e3d7`](https://github.com/felixmosh/bull-board/commit/701e3d79dee23096c6a9d342d03d19810cd3a3e8)
### [v3.11.1](https://github.com/felixmosh/bull-board/compare/v3.11.0...v3.11.1)

> 2022-06-01

### Dependency Updates
- bump ejs from 3.1.6 to 3.1.7 in /examples/with-hapi (@dependabot[bot]) [`bb87e77`](https://github.com/felixmosh/bull-board/commit/bb87e77e7778ceb4451bed32276bef15035b7c3a)
- bump ejs from 3.1.6 to 3.1.7 in /examples/with-hapi-auth (@dependabot[bot]) [`74c246e`](https://github.com/felixmosh/bull-board/commit/74c246e15c37e51f7c38c336154a67aae8e2bd15)
- bump ejs from 3.1.6 to 3.1.7 in /examples/with-koa (@dependabot[bot]) [`68350e5`](https://github.com/felixmosh/bull-board/commit/68350e54599f89cab1f8aefdffeef4744756f081)

### [v3.11.0](https://github.com/felixmosh/bull-board/compare/v3.10.7...v3.11.0)

> 2022-05-03

### Other Changes
- Update fastify examples (Felix Mosheev) [`7770850`](https://github.com/felixmosh/bull-board/commit/7770850c241a32ef7cf53da177049a7a6f223306)
- Add connection example (Felix Mosheev) [`0d10d20`](https://github.com/felixmosh/bull-board/commit/0d10d20d5d3a071b22bacf8b293af2f239413ce7)
- Add package list to README.md (Felix Mosheev) [`c565593`](https://github.com/felixmosh/bull-board/commit/c565593d0681eae882cb4a41a30f78d4f0404140)
- Upgrade to @fastify/static, closes #408 (Felix Mosheev) [`9473e6a`](https://github.com/felixmosh/bull-board/commit/9473e6a96c991f6a371529701f9b530a567a4278)
### [v3.10.7](https://github.com/felixmosh/bull-board/compare/v3.10.6...v3.10.7)

> 2022-04-24

### Other Changes
- Change min support to 14, 16 in ci (Felix Mosheev) [`e3c2f6a`](https://github.com/felixmosh/bull-board/commit/e3c2f6a65c28383060ddc14c562f615a33a07678)
### [v3.10.6](https://github.com/felixmosh/bull-board/compare/v3.10.5...v3.10.6)

> 2022-04-24

### Bug Fixes
- resolve @types/react to v17 (Felix Mosheev) [`025b13e`](https://github.com/felixmosh/bull-board/commit/025b13e45cfc51bb705e3dee5a2f994d43ef33a9)

### Other Changes
- Update lock file (Felix Mosheev) [`6ee3494`](https://github.com/felixmosh/bull-board/commit/6ee3494a8e2281ff66d8fec73d39e87a1e03d4d2)
- Bump deps (Felix Mosheev) [`0218db2`](https://github.com/felixmosh/bull-board/commit/0218db256f9b09234cbf2c6ebec3fc653a0e0e40)
### [v3.10.5](https://github.com/felixmosh/bull-board/compare/v3.10.4...v3.10.5)

> 2022-04-24

### Other Changes
- Upgrade deps of examples (Felix Mosheev) [`27708de`](https://github.com/felixmosh/bull-board/commit/27708de288bf3f7cefea29df561c30fadd57afcb)
- remove empty class (Felix Mosheev) [`1147472`](https://github.com/felixmosh/bull-board/commit/11474724c8f175968fcbd1e54f574b2ad9451be5)
### [v3.10.4](https://github.com/felixmosh/bull-board/compare/v3.10.3...v3.10.4)

> 2022-04-14

### Dependency Updates
- bump minimist from 1.2.5 to 1.2.6 (@dependabot[bot]) [`7310de9`](https://github.com/felixmosh/bull-board/commit/7310de9c9cf417826d608a5a42b417e391626925)
- bump minimist in /examples/with-fastify-auth (@dependabot[bot]) [`5c566d4`](https://github.com/felixmosh/bull-board/commit/5c566d406c431925be01a9dea46f1baa9795b419)

### Other Changes
- Deps bump (Felix Mosheev) [`cefe20f`](https://github.com/felixmosh/bull-board/commit/cefe20f98dd24f0d0113fe43504455d453f28ef9)
### [v3.10.3](https://github.com/felixmosh/bull-board/compare/v3.10.2...v3.10.3)

> 2022-04-08

### Bug Fixes
- Remove the fade-out effect due to scrollbar issue, fixes #399 (Felix Mosheev) [`2dc3daf`](https://github.com/felixmosh/bull-board/commit/2dc3dafad8e12ff370e6574d41e5874f4c2c970a)

### [v3.10.2](https://github.com/felixmosh/bull-board/compare/v3.10.1...v3.10.2)

> 2022-03-28

### Bug Fixes
- check if the job exists, closes #391 (Felix Mosheev) [`82873d5`](https://github.com/felixmosh/bull-board/commit/82873d5f05e351354368262ee42127df6e579b18)

### Dependency Updates
- bump ansi-regex in /examples/with-fastify-auth (@dependabot[bot]) [`f97564d`](https://github.com/felixmosh/bull-board/commit/f97564d76946d6cadb756cdfe70643b7fa8dae3f)
- bump node-forge from 1.2.1 to 1.3.0 (@dependabot[bot]) [`f77de9b`](https://github.com/felixmosh/bull-board/commit/f77de9bb21b63968ee292b5d4c6ae4e9b07f04c2)

### [v3.10.1](https://github.com/felixmosh/bull-board/compare/v3.10.0...v3.10.1)

> 2022-03-22

### Bug Fixes
- align attemptsMade to the behavior of BullMQ. (Felix Mosheev) [`d7bc49e`](https://github.com/felixmosh/bull-board/commit/d7bc49e71b92dd1840596681931b6bbfbc70cc57)

### Other Changes
- Bump deps (Felix Mosheev) [`bd7a6c0`](https://github.com/felixmosh/bull-board/commit/bd7a6c0923d41467a162c1c46a7e9dfbdd6856ce)
- Update ci steps to use node 14 + 16 (Felix Mosheev) [`5a6bd06`](https://github.com/felixmosh/bull-board/commit/5a6bd0639948044e24b1ab939ee53309fc361c05)
- Rollback pretty-bytes to v5 (Felix Mosheev) [`188fd98`](https://github.com/felixmosh/bull-board/commit/188fd982b103ba67ef29808c626d8f65eff03415)
### [v3.10.0](https://github.com/felixmosh/bull-board/compare/v3.9.4...v3.10.0)

> 2022-02-20

### Dependency Updates
- bump follow-redirects from 1.14.7 to 1.14.8 (#381) (@dependabot[bot]) [`52d733a`](https://github.com/felixmosh/bull-board/pull/381)

### Other Changes
- Refactor tests to remove inline snapshots (Felix Mosheev) [`66ec345`](https://github.com/felixmosh/bull-board/commit/66ec34578ac0ba7c0483bc33ef84975733083d89)
- Add canRetry options to queue (#384) (Jeremy Gillick) [`a5d937a`](https://github.com/felixmosh/bull-board/pull/384)
### [v3.9.4](https://github.com/felixmosh/bull-board/compare/v3.9.3...v3.9.4)

> 2022-02-08

### Bug Fixes
- fix test (Felix Mosheev) [`df80deb`](https://github.com/felixmosh/bull-board/commit/df80deb24b7637db38b2b15e04da4de619b00810)

### Other Changes
- Bump deps (Felix Mosheev) [`d4fdf02`](https://github.com/felixmosh/bull-board/commit/d4fdf02cd2326b1d6d3363ee1ce270c76b9db80f)
- fix test (Felix Mosheev) [`df80deb`](https://github.com/felixmosh/bull-board/commit/df80deb24b7637db38b2b15e04da4de619b00810)
- Make lint to error on console.logs (Felix Mosheev) [`488a721`](https://github.com/felixmosh/bull-board/commit/488a7219dd57ed1bd5f5691f195425cfdcfa63ca)
### [v3.9.3](https://github.com/felixmosh/bull-board/compare/v3.9.2...v3.9.3)

> 2022-02-07

### Other Changes
- Remove console.logs (Felix Mosheev) [`ab9d9eb`](https://github.com/felixmosh/bull-board/commit/ab9d9ebd2ac71f263143aff5ce6d36c8693a8e06)
### [v3.9.2](https://github.com/felixmosh/bull-board/compare/v3.9.1...v3.9.2)

> 2022-02-05

### Bug Fixes
- hide queue actions when queue is in readOnlyMode (Felix Mosheev) [`0b51e67`](https://github.com/felixmosh/bull-board/commit/0b51e679db9cd85e7f25defb5fa08a3603c66f6c)
- decode queue name to support url special chars, closes #375 (#376) (Felix Mosheev) [`4952801`](https://github.com/felixmosh/bull-board/pull/376)
- decode queue name to support url special chars, closes #375 (#376) (Felix Mosheev) [`4952801`](https://github.com/felixmosh/bull-board/commit/4952801a405c14400f881fb089879d4a99f81436)

### Dependency Updates
- bump node-fetch from 2.6.6 to 2.6.7 (#372) (@dependabot[bot]) [`2bbe763`](https://github.com/felixmosh/bull-board/pull/372)

### Other Changes
- Inject at the body (Felix Mosheev) [`7688f27`](https://github.com/felixmosh/bull-board/commit/7688f27d26ef789d3fe7ac9cd45bc708e65238b6)
### [v3.9.1](https://github.com/felixmosh/bull-board/compare/v3.9.0...v3.9.1)

> 2022-01-26

### Dependency Updates
- bump nanoid from 3.1.30 to 3.2.0 (#369) (@dependabot[bot]) [`5ac5137`](https://github.com/felixmosh/bull-board/pull/369)
- bump follow-redirects from 1.14.6 to 1.14.7 (#365) (@dependabot[bot]) [`b654ab1`](https://github.com/felixmosh/bull-board/pull/365)

### Other Changes
- Add fastify to example deps, #364 (Felix Mosheev) [`ddbff5f`](https://github.com/felixmosh/bull-board/commit/ddbff5f332719c70590683494226f0090db58c69)
- Show error message (Felix Mosheev) [`e779507`](https://github.com/felixmosh/bull-board/commit/e77950706c8f04c1723c81b3876846ddc8a4833a)
- Add stale bot (Felix Mosheev) [`a5c5833`](https://github.com/felixmosh/bull-board/commit/a5c5833fb0cd47aba299c7c7b9816bf37222893f)
- Improve performance (#371) (Felix Mosheev) [`46dd95d`](https://github.com/felixmosh/bull-board/pull/371)
### [v3.9.0](https://github.com/felixmosh/bull-board/compare/v3.8.2...v3.9.0)

> 2022-01-11

### Features
- add repeat label & change timeline text, #360 (Felix Mosheev) [`ec6bef4`](https://github.com/felixmosh/bull-board/commit/ec6bef47c5d47354b1811f35b757d6f8aad355c9)

### Bug Fixes
- overlay issue with confirm modal (Felix Mosheev) [`31681a4`](https://github.com/felixmosh/bull-board/commit/31681a499db8e241e1225bbd214de922498e2806)

### Other Changes
- Update gitignore (Felix Mosheev) [`1bf1a24`](https://github.com/felixmosh/bull-board/commit/1bf1a247c1aaaf28fefee862cb0074120bec3a1a)
### [v3.8.2](https://github.com/felixmosh/bull-board/compare/v3.8.1...v3.8.2)

> 2022-01-09

### Other Changes
- Bump deps (Felix Mosheev) [`5f32561`](https://github.com/felixmosh/bull-board/commit/5f32561c35a89ebe86b6155b1a62e02a69fcd9ac)
### [v3.8.1](https://github.com/felixmosh/bull-board/compare/v3.8.0...v3.8.1)

> 2021-12-08

### Refactoring
- Use Map as formatters holder (Felix Mosheev) [`ee74cdd`](https://github.com/felixmosh/bull-board/commit/ee74cdda3dadedf2c12f3a18de552f5e2a3308c9)
- Make default value for job's name defined at usage (Felix Mosheev) [`b306477`](https://github.com/felixmosh/bull-board/commit/b30647767de50953b6acc9f8acfd65c67db5b1bb)

### Other Changes
- Bump deps (Felix Mosheev) [`e7230ec`](https://github.com/felixmosh/bull-board/commit/e7230eca192b448e5b3d35098d76d4d98ae7c170)
### [v3.8.0](https://github.com/felixmosh/bull-board/compare/v3.7.2...v3.8.0)

> 2021-12-08

### Features
- add job name formatter (#359) (Felix Mosheev) [`8859c76`](https://github.com/felixmosh/bull-board/pull/359)

### Bug Fixes
- handle defaultValue for names when formatter is not exists (Felix Mosheev) [`8873d47`](https://github.com/felixmosh/bull-board/commit/8873d47ba11b299a3f9aeb89bcae03349482ccd8)

### Dependency Updates
- bump postcss from 7.0.35 to 7.0.39 (#356) (@dependabot[bot]) [`b3d251e`](https://github.com/felixmosh/bull-board/pull/356)
- bump fastify-static from 4.2.3 to 4.4.1 (#354) (@dependabot[bot]) [`fe43f9d`](https://github.com/felixmosh/bull-board/pull/354)
- bump axios from 0.21.1 to 0.21.2 (#353) (@dependabot[bot]) [`b61c9c0`](https://github.com/felixmosh/bull-board/pull/353)
- bump tar from 4.4.13 to 4.4.19 (#355) (@dependabot[bot]) [`b029ea8`](https://github.com/felixmosh/bull-board/pull/355)
- bump fastify-static in /examples/with-fastify-auth (#352) (@dependabot[bot]) [`8e258f7`](https://github.com/felixmosh/bull-board/pull/352)

### [v3.7.2](https://github.com/felixmosh/bull-board/compare/v3.7.1...v3.7.2)

> 2021-12-06

### [v3.7.1](https://github.com/felixmosh/bull-board/compare/v3.7.0...v3.7.1)

> 2021-12-06

### Dependency Updates
- bump fastify-static in /examples/with-fastify (#343) (@dependabot[bot]) [`989d1a8`](https://github.com/felixmosh/bull-board/pull/343)

### Other Changes
- add noindex meta tag (#351) (Jory Hatton) [`533aceb`](https://github.com/felixmosh/bull-board/pull/351)
### [v3.7.0](https://github.com/felixmosh/bull-board/compare/v3.6.0...v3.7.0)

> 2021-10-29

### Dependency Updates
- bump fastify-static in /examples/with-fastify (#337) (@dependabot[bot]) [`e98f009`](https://github.com/felixmosh/bull-board/pull/337)

### Other Changes
- Add Hapi route options to plugin (#342) (Felix Mosheev) [`5ed115d`](https://github.com/felixmosh/bull-board/pull/342)
- Add Hapi route options to plugin (#342) (Felix Mosheev) [`5ed115d`](https://github.com/felixmosh/bull-board/commit/5ed115d5968a6680dfd97697867fb6cfccb4fd2e)
### [v3.6.0](https://github.com/felixmosh/bull-board/compare/v3.5.5...v3.6.0)

> 2021-09-28

### Features
- Add prefix option to allow multiple queues with the same name, but on different envs (prod, stage) (#333) (Felix Mosheev) [`18fb21b`](https://github.com/felixmosh/bull-board/pull/333)
- Add prefix option to allow multiple queues with the same name, but on different envs (prod, stage) (#333) (Felix Mosheev) [`18fb21b`](https://github.com/felixmosh/bull-board/commit/18fb21b7763b8d7ca73f367a53e44d9a338e094c)

### Dependency Updates
- bump nth-check from 2.0.0 to 2.0.1 (#328) (@dependabot[bot]) [`6ff1728`](https://github.com/felixmosh/bull-board/pull/328)

### Other Changes
- Update README.md (Felix Mosheev) [`21e340f`](https://github.com/felixmosh/bull-board/commit/21e340fde7680634c4d7e23c55c15310977d20a7)
- Update README.md (Felix Mosheev) [`6ed28b0`](https://github.com/felixmosh/bull-board/commit/6ed28b02c1050952e3d270ee505f7ea14449f1a4)
- Remove unused return value from `createBullBoard()` (#329) (Joel Bradshaw) [`bd085ad`](https://github.com/felixmosh/bull-board/pull/329)
### [v3.5.5](https://github.com/felixmosh/bull-board/compare/v3.5.4...v3.5.5)

> 2021-09-21

### Bug Fixes
- fastify auth example (Felix Mosheev) [`ab2f391`](https://github.com/felixmosh/bull-board/commit/ab2f391be514cdf5b55b4d85ac0ce888dff43d3e)
- show retry button on failed tab (job can be retried) (#327) (Felix Mosheev) [`ed176d4`](https://github.com/felixmosh/bull-board/pull/327)

### Dependency Updates
- bump tmpl from 1.0.4 to 1.0.5 (#326) (@dependabot[bot]) [`469b714`](https://github.com/felixmosh/bull-board/pull/326)

### Other Changes
- Add fastify cookie based auth (Felix Mosheev) [`4794c56`](https://github.com/felixmosh/bull-board/commit/4794c567cf4dbf8e8886b903ac20d55f2845ec08)
- Add fastify example with Basic Auth (Felix Mosheev) [`f7d2b43`](https://github.com/felixmosh/bull-board/commit/f7d2b431a14497bf1e8454b43dc2f19dc398097e)
### [v3.5.4](https://github.com/felixmosh/bull-board/compare/v3.5.3...v3.5.4)

> 2021-08-30

### Other Changes
- Rollback @radix-ui/react-dropdown-menu due to https://github.com/radix-ui/primitives/issues/837 (#321) (Felix Mosheev) [`66c62d2`](https://github.com/felixmosh/bull-board/pull/321)
- Rollback @radix-ui/react-dropdown-menu due to https://github.com/radix-ui/primitives/issues/837 (#321) (Felix Mosheev) [`66c62d2`](https://github.com/felixmosh/bull-board/commit/66c62d2e4b5ad16ab8bf984979df624cb8e8a741)
### [v3.5.3](https://github.com/felixmosh/bull-board/compare/v3.5.2...v3.5.3)

> 2021-08-26

### Other Changes
- Bump deps (Felix Mosheev) [`f1a1c63`](https://github.com/felixmosh/bull-board/commit/f1a1c63335061d648b8a8218a697d00de70bb760)
### [v3.5.2](https://github.com/felixmosh/bull-board/compare/v3.5.1...v3.5.2)

> 2021-08-12

### Other Changes
- Revert "Sort jobs asc" (Felix Mosheev) [`858edd6`](https://github.com/felixmosh/bull-board/commit/858edd6001f180cf342926b5aed11d65370f0ac4)
### [v3.5.1](https://github.com/felixmosh/bull-board/compare/v3.5.0...v3.5.1)

> 2021-08-12

### Dependency Updates
- bump path-parse from 1.0.6 to 1.0.7 (#315) (@dependabot[bot]) [`a3ea58b`](https://github.com/felixmosh/bull-board/pull/315)

### Other Changes
- Move React development dependencies to devDependecies (#317) (Vasyl Boroviak) [`00b9973`](https://github.com/felixmosh/bull-board/pull/317)
### [v3.5.0](https://github.com/felixmosh/bull-board/compare/v3.4.1...v3.5.0)

> 2021-08-06

### Other Changes
- Improve search styles & ux (Felix Mosheev) [`c5d5cff`](https://github.com/felixmosh/bull-board/commit/c5d5cff8f649ec6c2bb7b0d3437f62478608d3b6)
- Added a filter input to the queue menu (#313) (James Ivings) [`c2092dc`](https://github.com/felixmosh/bull-board/pull/313)
### [v3.4.1](https://github.com/felixmosh/bull-board/compare/v3.4.0...v3.4.1)

> 2021-08-06

### Bug Fixes
- Allow bull-board to be bundled with webpack, fixes #310 (#312) (Felix Mosheev) [`aa20b01`](https://github.com/felixmosh/bull-board/pull/312)
- Allow bull-board to be bundled with webpack, fixes #310 (#312) (Felix Mosheev) [`aa20b01`](https://github.com/felixmosh/bull-board/commit/aa20b014169197076ac9b506d2a56ac41de1bd4d)

### [v3.4.0](https://github.com/felixmosh/bull-board/compare/v3.3.3...v3.4.0)

> 2021-08-03

### Features
- add pause / resume on queue level (#309) (Felix Mosheev) [`cdc2d63`](https://github.com/felixmosh/bull-board/pull/309)
- add pause / resume on queue level (#309) (Felix Mosheev) [`cdc2d63`](https://github.com/felixmosh/bull-board/commit/cdc2d63ea525838621663a86d0ba2cf5a309ee7f)

### [v3.3.3](https://github.com/felixmosh/bull-board/compare/v3.3.2...v3.3.3)

> 2021-08-03

### [v3.3.2](https://github.com/felixmosh/bull-board/compare/v3.3.1...v3.3.2)

> 2021-08-03

### Bug Fixes
- encode job-id, closes #307 (#308) (Felix Mosheev) [`4830c1d`](https://github.com/felixmosh/bull-board/pull/308)
- encode job-id, closes #307 (#308) (Felix Mosheev) [`4830c1d`](https://github.com/felixmosh/bull-board/commit/4830c1db79cb2599b8faf0fa4ffbbcdaff29d87e)

### [v3.3.1](https://github.com/felixmosh/bull-board/compare/v3.3.0...v3.3.1)

> 2021-07-25

### Other Changes
- Sort jobs asc (Felix Mosheev) [`6ed2f82`](https://github.com/felixmosh/bull-board/commit/6ed2f820f5d301efe4cf635db79cc7d4f55e9941)
### [v3.3.0](https://github.com/felixmosh/bull-board/compare/v3.2.11...v3.3.0)

> 2021-06-28

### Other Changes
- Show successful failed job with a green progress bar (Felix Mosheev) [`6654e22`](https://github.com/felixmosh/bull-board/commit/6654e22967da35e1e2f5485f9f7701e11838e1ca)
- Add confirmation modal on "dangerous" actions, closes #241 (#302) (Felix Mosheev) [`130df1b`](https://github.com/felixmosh/bull-board/pull/302)
- Add confirmation modal on "dangerous" actions, closes #241 (#302) (Felix Mosheev) [`130df1b`](https://github.com/felixmosh/bull-board/commit/130df1bb3754fa0ed5ecea56d2fa77345ae5675f)
### [v3.2.11](https://github.com/felixmosh/bull-board/compare/v3.2.10...v3.2.11)

> 2021-06-23

### Bug Fixes
- fix @bull-board/ui paths, closes #300 (#301) (Felix Mosheev) [`7dfae21`](https://github.com/felixmosh/bull-board/pull/301)
- fix @bull-board/ui paths, closes #300 (#301) (Felix Mosheev) [`7dfae21`](https://github.com/felixmosh/bull-board/commit/7dfae2163c40fee4702a16e19982e2c82cab4eb1)

### [v3.2.10](https://github.com/felixmosh/bull-board/compare/v3.2.9...v3.2.10)

> 2021-06-22

### Bug Fixes
- break long words in logs, data & error stack-trace, fixes #298 (#299) (Felix Mosheev) [`a1ed138`](https://github.com/felixmosh/bull-board/pull/299)
- break long words in logs, data & error stack-trace, fixes #298 (#299) (Felix Mosheev) [`a1ed138`](https://github.com/felixmosh/bull-board/commit/a1ed1382f0ae39871878f984706d485f8ba4f5a4)

### [v3.2.9](https://github.com/felixmosh/bull-board/compare/v3.2.8...v3.2.9)

> 2021-06-20

### Bug Fixes
- require ejs explicitly, fixes #297 (Felix Mosheev) [`a934cfe`](https://github.com/felixmosh/bull-board/commit/a934cfeff61c1976b34601d7503ed41f88f34a61)

### [v3.2.8](https://github.com/felixmosh/bull-board/compare/v3.2.7...v3.2.8)

> 2021-06-12

### Bug Fixes
- show failed job as "green" in active tab (#296) (Felix Mosheev) [`854c868`](https://github.com/felixmosh/bull-board/pull/296)

### Other Changes
- Update package.json (Felix Mosheev) [`5d8cada`](https://github.com/felixmosh/bull-board/commit/5d8cada5a5da9d6e8f33231e2ec34c9e10d53198)
- Update CODE_OF_CONDUCT.md (Felix Mosheev) [`29b3dbf`](https://github.com/felixmosh/bull-board/commit/29b3dbfd5b5b48813770a40cf6fecadef0a1158f)
### [v3.2.7](https://github.com/felixmosh/bull-board/compare/v3.2.6...v3.2.7)

> 2021-06-07

### Bug Fixes
- Show failed jobs as failed in "latest" tab (#293) (Felix Mosheev) [`804b0a3`](https://github.com/felixmosh/bull-board/pull/293)

### [v3.2.6](https://github.com/felixmosh/bull-board/compare/v3.2.5...v3.2.6)

> 2021-06-02

### Refactoring
- start using constants instead of strings (Felix Mosheev) [`15e3082`](https://github.com/felixmosh/bull-board/commit/15e30822af01083c38f40c545934fc28496b8bba)
- change example to use package instead of direct paths (Felix Mosheev) [`6a3c34f`](https://github.com/felixmosh/bull-board/commit/6a3c34fad71a3004611970b9cbe1e2fa7ca969a6)

### [v3.2.5](https://github.com/felixmosh/bull-board/compare/v3.2.4...v3.2.5)

> 2021-06-02

### Other Changes
- Change typings path, related to #289 (Felix Mosheev) [`8a2d055`](https://github.com/felixmosh/bull-board/commit/8a2d0558b8a2f2d76f51bc63c85f705950318b6d)
- Add clean task (Felix Mosheev) [`d852b72`](https://github.com/felixmosh/bull-board/commit/d852b7254fa67b2d1e738e09dc8591d653833c6a)
- Move react-paginate to dev-deps (Felix Mosheev) [`86483f0`](https://github.com/felixmosh/bull-board/commit/86483f0deaa2184b517ddf8a26d610c496309fb1)
### [v3.2.4](https://github.com/felixmosh/bull-board/compare/v3.2.3...v3.2.4)

> 2021-06-02

### Bug Fixes
- compile typings with rest of the lib (#292) (Felix Mosheev) [`629db86`](https://github.com/felixmosh/bull-board/pull/292)
- point global common typings to use dist (#290) (Felix Mosheev) [`9e05dc8`](https://github.com/felixmosh/bull-board/pull/290)

### Other Changes
- Ignore dist (Felix Mosheev) [`2f049e4`](https://github.com/felixmosh/bull-board/commit/2f049e48b42132290e838b3fe01706d3e366fbde)
- Prompt only version on release (Felix Mosheev) [`e5cf178`](https://github.com/felixmosh/bull-board/commit/e5cf178d91ada63515b553af58f1eb3dd0ed3cfb)
### [v3.2.3](https://github.com/felixmosh/bull-board/compare/v3.2.2...v3.2.3)

> 2021-06-02

### Other Changes
- Update logo in README.md (Felix Mosheev) [`49bc7fb`](https://github.com/felixmosh/bull-board/commit/49bc7fbdc0b27aa78de778468710c25bc8b99e67)
### [v3.2.2](https://github.com/felixmosh/bull-board/compare/v3.2.1...v3.2.2)

> 2021-06-02

### Bug Fixes
- Fix logo (Felix Mosheev) [`5c5add9`](https://github.com/felixmosh/bull-board/commit/5c5add93ba1e1d32b933c2216f7e093ab7c28256)

### Other Changes
- Fix logo (Felix Mosheev) [`5c5add9`](https://github.com/felixmosh/bull-board/commit/5c5add93ba1e1d32b933c2216f7e093ab7c28256)
### [v3.2.1](https://github.com/felixmosh/bull-board/compare/v3.2.0...v3.2.1)

> 2021-06-02

### Other Changes
- Add release hooks (Felix Mosheev) [`a995359`](https://github.com/felixmosh/bull-board/commit/a995359887758f735476850eda754d7d3f6c8a7f)
- Add fav icon & change the logo to be more consistent between OS's (#288) (Felix Mosheev) [`1298406`](https://github.com/felixmosh/bull-board/pull/288)
### [v3.2.0](https://github.com/felixmosh/bull-board/compare/v3.1.0...v3.2.0)

> 2021-06-02

### Other Changes
- Add koa example to readme (Felix Mosheev) [`762015b`](https://github.com/felixmosh/bull-board/commit/762015ba8838201613a630880ae920fc59ee349c)
- Add koa example to readme (Felix Mosheev) [`5cc2dd6`](https://github.com/felixmosh/bull-board/commit/5cc2dd62eb39a38bd0244c3402302db72433806e)
- Feat: Add pagination (#287) (Felix Mosheev) [`eec68eb`](https://github.com/felixmosh/bull-board/pull/287)
### [v3.1.0](https://github.com/felixmosh/bull-board/compare/v3.0.1...v3.1.0)

> 2021-06-01

### Other Changes
- Add koa adapter (#285) (Felix Mosheev) [`1f04bcc`](https://github.com/felixmosh/bull-board/pull/285)
### [v3.0.1](https://github.com/felixmosh/bull-board/compare/v3.0.0...v3.0.1)

> 2021-05-30

### Other Changes
- Update lock files (Felix Mosheev) [`cba3e3e`](https://github.com/felixmosh/bull-board/commit/cba3e3e9d7e8c1e38e0323bbc87e7e4100c59cf9)
- Add readme to all packages (Felix Mosheev) [`9e98bc5`](https://github.com/felixmosh/bull-board/commit/9e98bc5c5e68b382a6e47aa8db572fdc463adc54)
- Add keywords (Felix Mosheev) [`d80673a`](https://github.com/felixmosh/bull-board/commit/d80673ae32ea0d7fa3be95697f15af9873c1d71f)
## [v3.0.0](https://github.com/felixmosh/bull-board/compare/v2.1.3...v3.0.0)

> 2021-05-29

### Other Changes
- Add descriptions (Felix Mosheev) [`057ee57`](https://github.com/felixmosh/bull-board/commit/057ee570deaadcbffde33c2d889c8ea9bc002c2e)
- Change version to be the current one (Felix Mosheev) [`24b5516`](https://github.com/felixmosh/bull-board/commit/24b5516abc8eee98953323e0e74c1cb2190aa9b1)
- Remove private: true (Felix Mosheev) [`50b394c`](https://github.com/felixmosh/bull-board/commit/50b394c33dd09a368a9fc895de152bf786fd7364)
- Move bull-board to use mono-repo structure (#281) (Felix Mosheev) [`9631a12`](https://github.com/felixmosh/bull-board/pull/281)
### [v2.1.3](https://github.com/felixmosh/bull-board/compare/v2.1.2...v2.1.3)

> 2021-06-28

### Dependency Updates
- bump dns-packet from 1.3.1 to 1.3.4 (#279) (@dependabot[bot]) [`efdbd4c`](https://github.com/felixmosh/bull-board/pull/279)

### Other Changes
- Remove eslint-plugin-prettier since it formats differently then prettier it self (Felix Mosheev) [`ce93b4c`](https://github.com/felixmosh/bull-board/commit/ce93b4cdd16ccbf36300098f1ee9d38c2978149b)
- Add deprecation message (Felix Mosheev) [`94f68f7`](https://github.com/felixmosh/bull-board/commit/94f68f7b1b8e356b1bca8e1c4e08731aedc7f7fa)
### [v2.1.2](https://github.com/felixmosh/bull-board/compare/v2.1.1...v2.1.2)

> 2021-05-27

### Bug Fixes
- Fix prettier config && reformat the code (Felix Mosheev) [`ab134ca`](https://github.com/felixmosh/bull-board/commit/ab134ca0a26092c12b41c77b5159e21e24983fe4)
- Fix type issue (Felix Mosheev) [`04221c9`](https://github.com/felixmosh/bull-board/commit/04221c94242277363577d679a9524c857cc8b7e0)

### Other Changes
- Bump deps (Felix Mosheev) [`59ad669`](https://github.com/felixmosh/bull-board/commit/59ad66912dddfbbbdabc23024b96286e977c9d3a)
- Fix prettier config && reformat the code (Felix Mosheev) [`ab134ca`](https://github.com/felixmosh/bull-board/commit/ab134ca0a26092c12b41c77b5159e21e24983fe4)
- Fix type issue (Felix Mosheev) [`04221c9`](https://github.com/felixmosh/bull-board/commit/04221c94242277363577d679a9524c857cc8b7e0)
### [v2.1.1](https://github.com/felixmosh/bull-board/compare/v2.1.0...v2.1.1)

> 2021-05-26

### Bug Fixes
- Fix blurry fonts (Felix Mosheev) [`f1d9b04`](https://github.com/felixmosh/bull-board/commit/f1d9b044af872382a7a08dac5f7e5eb13acd4387)

### Other Changes
- Fix blurry fonts (Felix Mosheev) [`f1d9b04`](https://github.com/felixmosh/bull-board/commit/f1d9b044af872382a7a08dac5f7e5eb13acd4387)
### [v2.1.0](https://github.com/felixmosh/bull-board/compare/v2.0.3...v2.1.0)

> 2021-05-21

### Features
- add addQueue and removeQueue methods (#278) (Eric Hayes) [`c4b6763`](https://github.com/felixmosh/bull-board/pull/278)

### Bug Fixes
- fix ejs semicolon (#275) (Felix Mosheev) [`644ce99`](https://github.com/felixmosh/bull-board/pull/275)

### Other Changes
- Bump deps (Felix Mosheev) [`9990162`](https://github.com/felixmosh/bull-board/commit/99901623ab2c0e452c94cc783951203db854a14d)
- fix ejs semicolon (#275) (Felix Mosheev) [`644ce99`](https://github.com/felixmosh/bull-board/pull/275)
### [v2.0.3](https://github.com/felixmosh/bull-board/compare/v2.0.2...v2.0.3)

> 2021-05-09

### Bug Fixes
- Update ioredis types & align adapter types, closes #271, #272 (#273) (Felix Mosheev) [`a4bb5bc`](https://github.com/felixmosh/bull-board/pull/273)
- Update ioredis types & align adapter types, closes #271, #272 (#273) (Felix Mosheev) [`a4bb5bc`](https://github.com/felixmosh/bull-board/commit/a4bb5bce6418420f21f5e06b2b4b659bf0283790)

### Dependency Updates
- bump lodash in /examples/with-multiple-instances (#270) (@dependabot[bot]) [`ca4b5c9`](https://github.com/felixmosh/bull-board/pull/270)
- bump lodash from 4.17.20 to 4.17.21 in /examples/with-auth (#269) (@dependabot[bot]) [`0fff641`](https://github.com/felixmosh/bull-board/pull/269)

### Other Changes
- Update example deps (Felix Mosheev) [`0f4db3a`](https://github.com/felixmosh/bull-board/commit/0f4db3ab76289d5b4072801a937147a883798754)
### [v2.0.2](https://github.com/felixmosh/bull-board/compare/v2.0.1...v2.0.2)

> 2021-05-07

### Bug Fixes
- Fix typo (bullMQAdapter to BullMQAdapter) (#267) (Patrick Miller) [`715882e`](https://github.com/felixmosh/bull-board/pull/267)

### Refactoring
- extract common control code to queueProvider & jobProvider (#268) (Felix Mosheev) [`086cfe6`](https://github.com/felixmosh/bull-board/pull/268)

### Other Changes
- Update README.md (Felix Mosheev) [`a0f5e95`](https://github.com/felixmosh/bull-board/commit/a0f5e95c218873df82bde74de59c5a6bdede23a5)
- Fix typo (bullMQAdapter to BullMQAdapter) (#267) (Patrick Miller) [`715882e`](https://github.com/felixmosh/bull-board/pull/267)
### [v2.0.1](https://github.com/felixmosh/bull-board/compare/v2.0.0...v2.0.1)

> 2021-04-28

### Refactoring
- Remove client deps from lib's deps (#263) (Felix Mosheev) [`c726372`](https://github.com/felixmosh/bull-board/pull/263)

### Other Changes
- Update README.md (Felix Mosheev) [`6acb9ef`](https://github.com/felixmosh/bull-board/commit/6acb9efd1521f7563a947d01bf5729eb6fde416c)
- Update README.md (Felix Mosheev) [`fe903ee`](https://github.com/felixmosh/bull-board/commit/fe903ee2dece8bb36f4538a7afbb09c0986d6bba)
## [v2.0.0](https://github.com/felixmosh/bull-board/compare/v1.7.2...v2.0.0)

> 2021-04-27

### Refactoring
- Use Map to save given queues instead of POJO (Felix Mosheev) [`6f2c487`](https://github.com/felixmosh/bull-board/commit/6f2c48714bfb857696e8eaf1da0a1b40012b099f)

### Other Changes
- Re-Clean up package.json (Felix Mosheev) [`2aa46c7`](https://github.com/felixmosh/bull-board/commit/2aa46c7501df0c1fc9ea869970656476707f48d7)
- Clean up package.json (Felix Mosheev) [`82740c1`](https://github.com/felixmosh/bull-board/commit/82740c18c47c3c57f6dccc8906954e7250514150)
- V2 (#261) (Felix Mosheev) [`335fa61`](https://github.com/felixmosh/bull-board/pull/261)
- Move tests to `tests` folder (#260) (Felix Mosheev) [`f617cca`](https://github.com/felixmosh/bull-board/pull/260)
- V2 (#261) (Felix Mosheev) [`335fa61`](https://github.com/felixmosh/bull-board/commit/335fa6176c7a95da9613fce5c95e6510697ae5d0)
### [v1.7.2](https://github.com/felixmosh/bull-board/compare/v1.7.1...v1.7.2)

> 2021-04-22

### Bug Fixes
- scroll to top when search changes as well (Felix Mosheev) [`973f1a0`](https://github.com/felixmosh/bull-board/commit/973f1a05e4aa2d20129fad5bf3c7d0f4720623bd)
- crash on code is not part of childNode (#257) (Felix Mosheev) [`de6293d`](https://github.com/felixmosh/bull-board/pull/257)

### Other Changes
- Update tests (Felix Mosheev) [`41da350`](https://github.com/felixmosh/bull-board/commit/41da350ff79a1023bdb5dacc5d89c263ac117e37)
### [v1.7.1](https://github.com/felixmosh/bull-board/compare/v1.7.0...v1.7.1)

> 2021-04-22

### Features
- use bullMQ user friendly name (Felix Mosheev) [`f78bcf0`](https://github.com/felixmosh/bull-board/commit/f78bcf03afb0d328a14523a0174a4cd0d933e7bc)

### [v1.7.0](https://github.com/felixmosh/bull-board/compare/v1.6.0...v1.7.0)

> 2021-04-22

### Features
- Reset scroll position on page nave (Felix Mosheev) [`ce7bc8b`](https://github.com/felixmosh/bull-board/commit/ce7bc8b830f4b035a57f55d1c1c99548811646f5)
- Preserve active tab per queue (Felix Mosheev) [`134da9d`](https://github.com/felixmosh/bull-board/commit/134da9da6d6b09df8ef7978c3693798ebe8c2843)

### Bug Fixes
- Prevent polling leak by using intervals, closes #207 (#256) (Felix Mosheev) [`5aabc1b`](https://github.com/felixmosh/bull-board/pull/256)
- Prevent polling leak by using intervals, closes #207 (#256) (Felix Mosheev) [`5aabc1b`](https://github.com/felixmosh/bull-board/commit/5aabc1bc289976511c106902eb1cb72fb659bf9b)

### Refactoring
- Sync queue status with url (Felix Mosheev) [`d4be4e9`](https://github.com/felixmosh/bull-board/commit/d4be4e932ee7b16adbe4e8e1c9410010dd893c40)

### [v1.6.0](https://github.com/felixmosh/bull-board/compare/v1.5.3...v1.6.0)

> 2021-04-22

### Features
- Allow line break in job logs (#255) (Felix Mosheev) [`c00be41`](https://github.com/felixmosh/bull-board/pull/255)

### [v1.5.3](https://github.com/felixmosh/bull-board/compare/v1.5.2...v1.5.3)

> 2021-04-21

### Bug Fixes
- Fix lint deprecated config (Felix Mosheev) [`8f866c2`](https://github.com/felixmosh/bull-board/commit/8f866c2efa6954b17e9ff1e6e465677cc6ce3527)

### Other Changes
- Fix lint deprecated config (Felix Mosheev) [`8f866c2`](https://github.com/felixmosh/bull-board/commit/8f866c2efa6954b17e9ff1e6e465677cc6ce3527)
- Remove snyk test since it is available as Github bot (Felix Mosheev) [`868a984`](https://github.com/felixmosh/bull-board/commit/868a984c1a549dfb6804411bd50a4d68c592917d)
- Add @types/ioredis as dependency (Felix Mosheev) [`78f0b2a`](https://github.com/felixmosh/bull-board/commit/78f0b2a18f48effa512bb7abb4567569ef05a05b)
### [v1.5.2](https://github.com/felixmosh/bull-board/compare/v1.5.1...v1.5.2)

> 2021-04-21

### Other Changes
- Change example to TS (Felix Mosheev) [`dbf995e`](https://github.com/felixmosh/bull-board/commit/dbf995e8197a17261bf840ec0878b9b503477666)
- Update lock file (Felix Mosheev) [`ae4e6f3`](https://github.com/felixmosh/bull-board/commit/ae4e6f3617f7bee80c253d0ab6a8163067fd97bd)
- Bump deps (Felix Mosheev) [`8c7f652`](https://github.com/felixmosh/bull-board/commit/8c7f6525d5bd187a4aa8eb965d27c2220425e48c)
### [v1.5.1](https://github.com/felixmosh/bull-board/compare/v1.5.0...v1.5.1)

> 2021-03-22

### Bug Fixes
- allow action button tooltips to appear, closes #245 (Felix Mosheev) [`7d6ed75`](https://github.com/felixmosh/bull-board/commit/7d6ed75a4e9b7f496aac82164aa0c6c4ed22b71c)

### [v1.5.0](https://github.com/felixmosh/bull-board/compare/v1.4.2...v1.5.0)

> 2021-03-22

### Dependency Updates
- bump react-dev-utils from 11.0.1 to 11.0.4 (#244) (@dependabot[bot]) [`672f654`](https://github.com/felixmosh/bull-board/pull/244)

### Other Changes
- Bump deps (Felix Mosheev) [`834b1c8`](https://github.com/felixmosh/bull-board/commit/834b1c8cf273364656653a8948a31e6f7a41f68c)
- Add job logs, (#246) (Felix Mosheev) [`eadd58c`](https://github.com/felixmosh/bull-board/pull/246)
- Add job logs, (#246) (Felix Mosheev) [`eadd58c`](https://github.com/felixmosh/bull-board/commit/eadd58c74075fc94eb90849c1d4dbfc853f78a9e)
### [v1.4.2](https://github.com/felixmosh/bull-board/compare/v1.4.1...v1.4.2)

> 2021-03-10

### Bug Fixes
- Ignore nullish jobs, closes #176 (#243) (Felix Mosheev) [`71aed6a`](https://github.com/felixmosh/bull-board/pull/243)
- Ignore nullish jobs, closes #176 (#243) (Felix Mosheev) [`71aed6a`](https://github.com/felixmosh/bull-board/commit/71aed6ae40928aeeffa4fa630cc48b0f01a0dc2e)

### Chores
- Bump examples deps (Felix Mosheev) [`d3203d8`](https://github.com/felixmosh/bull-board/commit/d3203d86aaf4845d425d55c723201acb8d45b8f1)

### [v1.4.1](https://github.com/felixmosh/bull-board/compare/v1.4.0...v1.4.1)

> 2021-02-25

### Bug Fixes
- Handle nullish timestamp / processedOn fields, closes #203 (#239) (Felix Mosheev) [`e974a84`](https://github.com/felixmosh/bull-board/pull/239)
- Handle nullish timestamp / processedOn fields, closes #203 (#239) (Felix Mosheev) [`e974a84`](https://github.com/felixmosh/bull-board/commit/e974a845e0c7a7705defa3babe15a8e91f94ab76)

### [v1.4.0](https://github.com/felixmosh/bull-board/compare/v1.3.1...v1.4.0)

> 2021-02-24

### Features
- allow to pass a data & returnValue formatters (#238) (Felix Mosheev) [`d4ee5b9`](https://github.com/felixmosh/bull-board/pull/238)

### [v1.3.1](https://github.com/felixmosh/bull-board/compare/v1.3.0...v1.3.1)

> 2021-02-17

### Bug Fixes
- Handle an empty queue array (#236) (Felix Mosheev) [`44a7a78`](https://github.com/felixmosh/bull-board/pull/236)

### Other Changes
- Rename build:ui:watch to start:dev:ui command (Felix Mosheev) [`353c327`](https://github.com/felixmosh/bull-board/commit/353c32750820c5cebcb533ea7d0335a50e76c191)
- Handle empty stacktraces, it comes as [null] / [""] (#235) (Felix Mosheev) [`1baa8e2`](https://github.com/felixmosh/bull-board/pull/235)
- Change repo location (#234) (Felix Mosheev) [`752659c`](https://github.com/felixmosh/bull-board/pull/234)
- Add tooltip to support queues with long names, closes #222 (#232) (Felix Mosheev) [`ef4bb22`](https://github.com/felixmosh/bull-board/pull/232)
- Add tooltip to support queues with long names, closes #222 (#232) (Felix Mosheev) [`ef4bb22`](https://github.com/felixmosh/bull-board/commit/ef4bb22b1d17e0d74fcb4c40b06d0bf6b6e575e7)
### [v1.3.0](https://github.com/felixmosh/bull-board/compare/v1.2.0...v1.3.0)

> 2021-02-16

### Bug Fixes
- package.json & yarn.lock to reduce vulnerabilities (#226) (Vitor Capretz) [`5142a27`](https://github.com/felixmosh/bull-board/pull/226)
- Fix example return value (#208) (Felix Mosheev) [`991e230`](https://github.com/felixmosh/bull-board/pull/208)

### Other Changes
- Make release process to be automatically but triggered manually (#231) (Felix Mosheev) [`fe666e1`](https://github.com/felixmosh/bull-board/pull/231)
- Display failed reason (if there is no stacktrace to show) (#228) (Jos) [`6f70231`](https://github.com/felixmosh/bull-board/pull/228)
- Refactor error handlers in routes & ui (#221) (Felix Mosheev) [`18c2c10`](https://github.com/felixmosh/bull-board/pull/221)
- Bump node-notifier from 8.0.0 to 8.0.1 (#205) (@dependabot[bot]) [`827355b`](https://github.com/felixmosh/bull-board/pull/205)
- Add read only mode, closes #219 (#220) (Felix Mosheev) [`82ca337`](https://github.com/felixmosh/bull-board/pull/220)
- Close #217 Configure basePath doc (#218) (SoftBrix) [`cd9d819`](https://github.com/felixmosh/bull-board/pull/218)
- Fix example return value (#208) (Felix Mosheev) [`991e230`](https://github.com/felixmosh/bull-board/pull/208)
- Handle better return type lint rule (#206) (Felix Mosheev) [`e52fe8d`](https://github.com/felixmosh/bull-board/pull/206)
- Add read only mode, closes #219 (#220) (Felix Mosheev) [`82ca337`](https://github.com/felixmosh/bull-board/commit/82ca337dac03b8be1182f824ab343a5bc749e08d)
- Close #217 Configure basePath doc (#218) (SoftBrix) [`cd9d819`](https://github.com/felixmosh/bull-board/commit/cd9d81985f89f42622c44d9ed4d6c511af5cb455)
### [v1.2.0](https://github.com/felixmosh/bull-board/compare/v1.1.2...v1.2.0)

> 2020-12-16

### Other Changes
- Merge pull request #200 from felixmosh/bump-version (Vitor Capretz) [`a9217bb`](https://github.com/felixmosh/bull-board/pull/200)
- Bump ini from 1.3.5 to 1.3.8 (#199) (@dependabot[bot]) [`174452f`](https://github.com/felixmosh/bull-board/pull/199)
- Add auth example (#196) (Felix Mosheev) [`4cc7887`](https://github.com/felixmosh/bull-board/pull/196)
- Add return value 184 (#190) (Felix Mosheev) [`eb47e1c`](https://github.com/felixmosh/bull-board/pull/190)
- HMR for dev mode (#189) (Felix Mosheev) [`1c48270`](https://github.com/felixmosh/bull-board/pull/189)
- Bump deps to latest (#188) (Felix Mosheev) [`8d14e0c`](https://github.com/felixmosh/bull-board/pull/188)
- Add return value 184 (#190) (Felix Mosheev) [`eb47e1c`](https://github.com/felixmosh/bull-board/commit/eb47e1cf836c1bf0a9f7c49528466e6a7db00bee)
### [v1.1.2](https://github.com/felixmosh/bull-board/compare/1.1.1...v1.1.2)

> 2020-12-07

### Other Changes
- Merge pull request #192 from vcapretz/release-fix-highlighter (Vitor Capretz) [`447c2f4`](https://github.com/felixmosh/bull-board/pull/192)
- Merge pull request #187 from felixmosh/fix-highlightjs (Vitor Capretz) [`4331cb3`](https://github.com/felixmosh/bull-board/pull/187)
- Bump highlight.js from 9.18.3 to 10.4.1 (#186) (@dependabot[bot]) [`b6a9ce1`](https://github.com/felixmosh/bull-board/pull/186)
### [1.1.1](https://github.com/felixmosh/bull-board/compare/v1.1.0...1.1.1)

> 2020-12-02

### Other Changes
- release 1.1.1 (#183) (Vitor Capretz) [`3f7c0dc`](https://github.com/felixmosh/bull-board/pull/183)
- Merge pull request #182 from felixmosh/fix-180 (Vitor Capretz) [`fbb5c2a`](https://github.com/felixmosh/bull-board/pull/182)
### [v1.1.0](https://github.com/felixmosh/bull-board/compare/v1.0.1...v1.1.0)

> 2020-12-02

### Refactoring
- use adapters as queue access (#177) (Felix Mosheev) [`869729d`](https://github.com/felixmosh/bull-board/pull/177)

### Other Changes
- Merge pull request #181 from vcapretz/release-11 (Vitor Capretz) [`21917e2`](https://github.com/felixmosh/bull-board/pull/181)
### [v1.0.1](https://github.com/felixmosh/bull-board/compare/v1.0.0...v1.0.1)

> 2020-11-26

### Bug Fixes
- Make bullmq as dep instead of devDep (#171) (Felix Mosheev) [`4eb4963`](https://github.com/felixmosh/bull-board/pull/171)

### Other Changes
- Bump package version (#173) (Vitor Capretz) [`ac3c330`](https://github.com/felixmosh/bull-board/pull/173)
- Update README.md (#169) (Vitor Capretz) [`4e2e6a6`](https://github.com/felixmosh/bull-board/pull/169)
## [v1.0.0](https://github.com/felixmosh/bull-board/compare/v1.0.0-beta.1...v1.0.0)

> 2020-11-25

### Bug Fixes
- long tab content overflows (#162) (Felix Mosheev) [`dd4e141`](https://github.com/felixmosh/bull-board/pull/162)
- long job id overlaps job name, fixes #159 (#160) (Felix Mosheev) [`beb4aec`](https://github.com/felixmosh/bull-board/pull/160)
- long job id overlaps job name, fixes #159 (#160) (Felix Mosheev) [`beb4aec`](https://github.com/felixmosh/bull-board/commit/beb4aecd7f2c46354d5edeef9b6fcb6ebb5487a1)

### Other Changes
- Merge pull request #166 from vcapretz/release-v1 (Vitor Capretz) [`d4b39c9`](https://github.com/felixmosh/bull-board/pull/166)
### [v1.0.0-beta.1](https://github.com/felixmosh/bull-board/compare/1.0.0-alpha.12...v1.0.0-beta.1)

> 2020-11-11

### Other Changes
- Merge pull request #158 from vcapretz/release-beta (Vitor Capretz) [`210c962`](https://github.com/felixmosh/bull-board/pull/158)
- Merge pull request #152 from vcapretz/vcapretz/remove-docs-website (Vitor Capretz) [`189962a`](https://github.com/felixmosh/bull-board/pull/152)
### [1.0.0-alpha.12](https://github.com/felixmosh/bull-board/compare/v1.0.0-alpha.11...1.0.0-alpha.12)

> 2020-11-05

### Bug Fixes
- fix #147 (#148) (Jonas Kirch) [`327cf90`](https://github.com/felixmosh/bull-board/pull/148)
- Fix safari double borders (#144) (Felix Mosheev) [`5519137`](https://github.com/felixmosh/bull-board/pull/144)
- fix #147 (#148) (Jonas Kirch) [`327cf90`](https://github.com/felixmosh/bull-board/commit/327cf90a335a28574f2b954fe09c7cfd9960624a)

### Other Changes
- Merge pull request #150 from vcapretz/felixmosh-patch-1 (Vitor Capretz) [`81ed8b5`](https://github.com/felixmosh/bull-board/pull/150)
- Read base path from &lt;base&gt;, removes the inline scripts, fixes #91 #130 (#149) (Felix Mosheev) [`cbc3830`](https://github.com/felixmosh/bull-board/pull/149)
- fix #147 (#148) (Jonas Kirch) [`327cf90`](https://github.com/felixmosh/bull-board/pull/148)
- Fix safari double borders (#144) (Felix Mosheev) [`5519137`](https://github.com/felixmosh/bull-board/pull/144)
- Update screen shots (#145) (Felix Mosheev) [`f81cfdb`](https://github.com/felixmosh/bull-board/pull/145)
- Read base path from &lt;base&gt;, removes the inline scripts, fixes #91 #130 (#149) (Felix Mosheev) [`cbc3830`](https://github.com/felixmosh/bull-board/commit/cbc3830a188d05b136886d13377f59535e1c8357)
- fix #147 (#148) (Jonas Kirch) [`327cf90`](https://github.com/felixmosh/bull-board/commit/327cf90a335a28574f2b954fe09c7cfd9960624a)
### [v1.0.0-alpha.11](https://github.com/felixmosh/bull-board/compare/v1.0.0-alpha.10...v1.0.0-alpha.11)

> 2020-10-19

### Other Changes
- add alpha section to the readme (Vitor Capretz) [`792ddd5`](https://github.com/felixmosh/bull-board/commit/792ddd5ce0df972b8cf276dd4f8ad087964cd842)
- Bump version (Felix Mosheev) [`f211fff`](https://github.com/felixmosh/bull-board/commit/f211fffd736f9678b56c2607348b397521beb0b2)
- Merge pull request #143 from vcapretz/felixmosh-patch-1 (Vitor Capretz) [`8386b80`](https://github.com/felixmosh/bull-board/pull/143)
- Redesign the board (#140) (Felix Mosheev) [`bf09b7d`](https://github.com/felixmosh/bull-board/pull/140)
- Merge pull request #134 from vcapretz/dependabot/npm_and_yarn/website/decompress-4.2.1 (Vitor Capretz) [`0b296fc`](https://github.com/felixmosh/bull-board/pull/134)
- Merge pull request #133 from vcapretz/dependabot/npm_and_yarn/bl-4.0.3 (Vitor Capretz) [`a7e0741`](https://github.com/felixmosh/bull-board/pull/133)
- Merge pull request #135 from felixmosh/Improve-ui-build (Vitor Capretz) [`4eb4b09`](https://github.com/felixmosh/bull-board/pull/135)
### [v1.0.0-alpha.10](https://github.com/felixmosh/bull-board/compare/v1.0.0-alpha.9...v1.0.0-alpha.10)

> 2020-08-20

### Features
- add clean single job functionality (Alice) [`6520f50`](https://github.com/felixmosh/bull-board/commit/6520f505557a126ca30f275125e164058daa9fb1)

### Bug Fixes
- linter (Alice) [`33ec7d5`](https://github.com/felixmosh/bull-board/commit/33ec7d54f7bfa6b52e8322100daadf02584a5612)

### Other Changes
- Merge pull request #129 from vcapretz/new-alpha-release (Vitor Capretz) [`eec8ea1`](https://github.com/felixmosh/bull-board/pull/129)
- Merge pull request #116 from aliceclv/master (Vitor Capretz) [`b481ecd`](https://github.com/felixmosh/bull-board/pull/116)
### [v1.0.0-alpha.9](https://github.com/felixmosh/bull-board/compare/v1.0.0-alpha.8...v1.0.0-alpha.9)

> 2020-08-07

### Features
- close tab on click (Alice) [`df99926`](https://github.com/felixmosh/bull-board/commit/df99926b96d75471d0519d2be484b27c32366d87)
- toggle id display for job (Alice) [`2efd1f8`](https://github.com/felixmosh/bull-board/commit/2efd1f86207bcd8ebf9a9393f2af30c97059142f)

### Bug Fixes
- better constant naming & display for jobId (Alice) [`8b3b6d2`](https://github.com/felixmosh/bull-board/commit/8b3b6d2cc189d53ca9808d7ec8f167865e30b2b8)

### Other Changes
- Merge pull request #127 from vcapretz/new-alpha (Vitor Capretz) [`a702809`](https://github.com/felixmosh/bull-board/pull/127)
- Merge pull request #121 from vcapretz/dependabot/npm_and_yarn/website/lodash-4.17.19 (Vitor Capretz) [`9277124`](https://github.com/felixmosh/bull-board/pull/121)
- Merge pull request #123 from vcapretz/dependabot/npm_and_yarn/elliptic-6.5.3 (Vitor Capretz) [`3510ee8`](https://github.com/felixmosh/bull-board/pull/123)
- Merge pull request #117 from aliceclv/feat/toggle-data-id (Vitor Capretz) [`1a1ba42`](https://github.com/felixmosh/bull-board/pull/117)
- Merge pull request #118 from aliceclv/feat/close-tab-on-click (Vitor Capretz) [`a58ee5e`](https://github.com/felixmosh/bull-board/pull/118)
- Merge pull request #122 from joaomilho/master (Vitor Capretz) [`dbff38a`](https://github.com/felixmosh/bull-board/pull/122)
- Merge pull request #111 from vcapretz/dependabot/npm_and_yarn/website/websocket-extensions-0.1.4 (Vitor Capretz) [`52bbc3e`](https://github.com/felixmosh/bull-board/pull/111)
### [v1.0.0-alpha.8](https://github.com/felixmosh/bull-board/compare/v1.0.0-alpha.7...v1.0.0-alpha.8)

> 2020-06-01

### Bug Fixes
- .snyk & package.json to reduce vulnerabilities (@snyk-bot) [`31ef3b4`](https://github.com/felixmosh/bull-board/commit/31ef3b421cea46678eed37448076c01ef38bb0fa)
- .snyk & package.json to reduce vulnerabilities (@snyk-bot) [`5a6c7ef`](https://github.com/felixmosh/bull-board/commit/5a6c7ef8108d4ba0ab5f53833c8c7d919a94a7df)

### Other Changes
- bump alpha version (Vitor Capretz) [`bed2d85`](https://github.com/felixmosh/bull-board/commit/bed2d85095abea9d60f469fddb2f6649b9480ecc)
- Merge pull request #102 from vcapretz/snyk-fix-4dcb536dcb8d6b26e0c6160f14ab5508 (Vitor Capretz) [`4c7b2a5`](https://github.com/felixmosh/bull-board/pull/102)
- Merge pull request #104 from KyleCulp/master (Vitor Capretz) [`756fcd0`](https://github.com/felixmosh/bull-board/pull/104)
### [v1.0.0-alpha.7](https://github.com/felixmosh/bull-board/compare/v1.0.0-alpha.6...v1.0.0-alpha.7)

> 2020-03-27

### Other Changes
- new alpha version (Vitor Capretz) [`3537050`](https://github.com/felixmosh/bull-board/commit/3537050bf125587b30cea98e8af3149c75e4beba)
### [v1.0.0-alpha.6](https://github.com/felixmosh/bull-board/compare/v1.0.0-alpha.5...v1.0.0-alpha.6)

> 2020-03-27

### Bug Fixes
- fix lint (Mateusz Worotyński) [`62b5ee8`](https://github.com/felixmosh/bull-board/commit/62b5ee809906582cd4fa6345a0695c4c6252699e)

### Other Changes
- Move dependencies from dev to production (Yurick) [`d8c42f5`](https://github.com/felixmosh/bull-board/commit/d8c42f540db7f65361078aabe42be43d44100118)
- fix lint (Mateusz Worotyński) [`62b5ee8`](https://github.com/felixmosh/bull-board/commit/62b5ee809906582cd4fa6345a0695c4c6252699e)
- wrap encodeURIComponent to queueName in store methods (Mateusz Worotyński) [`d227beb`](https://github.com/felixmosh/bull-board/commit/d227beb58c684f8e62656079b01fd613287fdec1)
- Merge pull request #93 from vcapretz/add-data-and-opts-to-failed-tab (Vitor Capretz) [`9d27824`](https://github.com/felixmosh/bull-board/pull/93)
- Merge pull request #88 from katsanva/feat/replace-queues (Vitor Capretz) [`56b976d`](https://github.com/felixmosh/bull-board/pull/88)
- Merge pull request #87 from worotyns/fix-request-with-slash-in-queue-name (Vitor Capretz) [`fff938f`](https://github.com/felixmosh/bull-board/pull/87)
- Merge pull request #89 from Yurickh/move-dependencies (Vitor Capretz) [`06f5ab3`](https://github.com/felixmosh/bull-board/pull/89)
### [v1.0.0-alpha.5](https://github.com/felixmosh/bull-board/compare/v1.0.0-alpha.4...v1.0.0-alpha.5)

> 2020-03-08

### Other Changes
- bump libs (Vitor Capretz) [`4ee828f`](https://github.com/felixmosh/bull-board/commit/4ee828faa3212f0b77ec64cde2432c8c3a0cc99e)
- add redis-info from registry (Vitor Capretz) [`e3c09e8`](https://github.com/felixmosh/bull-board/commit/e3c09e858fdbe21cf009cc94d8b0d6cdca00c92a)
- new alpha (Vitor Capretz) [`45b82cc`](https://github.com/felixmosh/bull-board/commit/45b82ccf2d5dee36fa1c3b91aaa23778c807369e)
- Merge pull request #83 from vcapretz/redis-info-type (Vitor Capretz) [`02deb22`](https://github.com/felixmosh/bull-board/pull/83)
### [v1.0.0-alpha.4](https://github.com/felixmosh/bull-board/compare/v1.0.0-alpha.3...v1.0.0-alpha.4)

> 2020-03-08

### Other Changes
- remove prepare script (Vitor Capretz) [`61bfcbb`](https://github.com/felixmosh/bull-board/commit/61bfcbb1e38be4ba534d8f0996bd9e3880ca3764)
### [v1.0.0-alpha.3](https://github.com/felixmosh/bull-board/compare/v1.0.0-alpha.2...v1.0.0-alpha.3)

> 2020-03-08

### Bug Fixes
- fix scripts to publish package (Vitor Capretz) [`8ed0a76`](https://github.com/felixmosh/bull-board/commit/8ed0a7634a69bfe45379243c1db4a80bf2416cd5)

### Other Changes
- fix scripts to publish package (Vitor Capretz) [`8ed0a76`](https://github.com/felixmosh/bull-board/commit/8ed0a7634a69bfe45379243c1db4a80bf2416cd5)
### [v1.0.0-alpha.2](https://github.com/felixmosh/bull-board/compare/v1.0.0-alpha.1...v1.0.0-alpha.2)

> 2020-03-08

### Documentation
- fix small typo (Arthur Denner) [`9f41649`](https://github.com/felixmosh/bull-board/commit/9f4164928abc26ff5c535588abb7a7cfbccff890)

### Other Changes
- introduce dockest (Erik Engervall) [`280d770`](https://github.com/felixmosh/bull-board/commit/280d7706899345c5a9d5c65eefd302c797065c45)
- Remove unnecessary comma (@chuck) [`758e286`](https://github.com/felixmosh/bull-board/commit/758e286c8a5cb58a5daf8053094d10d5dcb49adb)
- Merge pull request #82 from hans-lizihan/master (Vitor Capretz) [`c80dfe1`](https://github.com/felixmosh/bull-board/pull/82)
- Merge pull request #80 from vcapretz/fix-relative-paths (Vitor Capretz) [`ac3c382`](https://github.com/felixmosh/bull-board/pull/80)
- Merge pull request #73 from vcapretz/introduce-integration-testing (Vitor Capretz) [`1a56445`](https://github.com/felixmosh/bull-board/pull/73)
- Merge pull request #79 from arthurdenner/patch-1 (Vitor Capretz) [`116fdae`](https://github.com/felixmosh/bull-board/pull/79)
- Merge pull request #75 from gohiei/add-clean-all-for-completed-jobs (Vitor Capretz) [`b5b8d50`](https://github.com/felixmosh/bull-board/pull/75)
- Merge pull request #76 from gohiei/add-custom-options (Vitor Capretz) [`f2b9112`](https://github.com/felixmosh/bull-board/pull/76)
- Merge pull request #77 from gohiei/add-promote-job (Vitor Capretz) [`910c354`](https://github.com/felixmosh/bull-board/pull/77)
- Merge pull request #74 from gohiei/fix-delayed (Vitor Capretz) [`bf5d08e`](https://github.com/felixmosh/bull-board/pull/74)
### [v1.0.0-alpha.1](https://github.com/felixmosh/bull-board/compare/v1.0.0-alpha.0...v1.0.0-alpha.1)

> 2020-02-09

### Other Changes
- Update Queue.tsx to use top level types (Yurick) [`64ec27c`](https://github.com/felixmosh/bull-board/commit/64ec27c63450e6ffaee0bc19844f57a98889c1b8)
- Move Status type to constants (Yurick) [`4799c34`](https://github.com/felixmosh/bull-board/commit/4799c349037a98a673eb690629a3c68746f11219)
- Change Queues to use top level types (Yurick) [`6c54cbf`](https://github.com/felixmosh/bull-board/commit/6c54cbfecb15097675eb938630e145d7d84c273b)
- Merge pull request #71 from vcapretz/alpha-release-1 (Vitor Capretz) [`90c739d`](https://github.com/felixmosh/bull-board/pull/71)
- Merge pull request #64 from Yurickh/fix-delayed-tab (Vitor Capretz) [`a0de387`](https://github.com/felixmosh/bull-board/pull/64)
- Merge pull request #69 from vcapretz/update-pipeline (Vitor Capretz) [`d6384f4`](https://github.com/felixmosh/bull-board/pull/69)
- Merge pull request #61 from ex7r3me/master (Vitor Capretz) [`6cbc864`](https://github.com/felixmosh/bull-board/pull/61)
- Merge pull request #63 from vcapretz/automate-publishing (Vitor Capretz) [`571f78b`](https://github.com/felixmosh/bull-board/pull/63)
### [v1.0.0-alpha.0](https://github.com/felixmosh/bull-board/compare/0.10.0...v1.0.0-alpha.0)

> 2020-01-24

### Other Changes
- [WIP] introducing typescript, still unstable (Erik Engervall) [`778027a`](https://github.com/felixmosh/bull-board/commit/778027ab8b32f407dca44dd7adcc8bf88b5d9b89)
- properly config eslint/prettier and fix files (Vitor Capretz) [`bcb169e`](https://github.com/felixmosh/bull-board/commit/bcb169efbd2eceaed07863c92549e9ae693a05c6)
- migrating client to TS (Erik Engervall) [`98dd39f`](https://github.com/felixmosh/bull-board/commit/98dd39f1aef8ebed41a0d464e08d11a0e0067d00)
- Merge pull request #62 from vcapretz/automate-publishing (Vitor Capretz) [`9f27366`](https://github.com/felixmosh/bull-board/pull/62)
- Merge pull request #60 from vcapretz/publish-website (Vitor Capretz) [`41c3c6b`](https://github.com/felixmosh/bull-board/pull/60)
- Add website, changelog, trivial unit tests and issue templates (#55) (Erik Engervall) [`239d07e`](https://github.com/felixmosh/bull-board/pull/55)
- Merge pull request #53 from vcapretz/erikengervall-patch-1 (Vitor Capretz) [`36432c2`](https://github.com/felixmosh/bull-board/pull/53)
- Merge pull request #51 from vcapretz/revamp (Vitor Capretz) [`8ce8a21`](https://github.com/felixmosh/bull-board/pull/51)
- Merge pull request #49 from wavyapp/bullmq-compat (Vitor Capretz) [`ed9ab9b`](https://github.com/felixmosh/bull-board/pull/49)
- Merge pull request #50 from ex7r3me/master (Vitor Capretz) [`63b9d30`](https://github.com/felixmosh/bull-board/pull/50)
- Merge pull request #46 from vcapretz/dependabot/npm_and_yarn/handlebars-4.5.3 (Vitor Capretz) [`402b9c6`](https://github.com/felixmosh/bull-board/pull/46)
### [0.10.0](https://github.com/felixmosh/bull-board/compare/v0.9.0...0.10.0)

> 2020-11-05

### Other Changes
- Bump latest stable version (Vitor Capretz) [`5592058`](https://github.com/felixmosh/bull-board/commit/55920588ad1a5aea98f5d0c7028a81f1b5ef272d)
- Merge pull request #153 from vcapretz/vcapretz/bump-latest-stable (Vitor Capretz) [`654c279`](https://github.com/felixmosh/bull-board/pull/153)
- Merge pull request #138 from spalger/csp-friendly (Vitor Capretz) [`9e459c5`](https://github.com/felixmosh/bull-board/pull/138)
### [v0.9.0](https://github.com/felixmosh/bull-board/compare/v0.8.0...v0.9.0)

> 2020-06-03

### Other Changes
- complete frontnd pagination component (Shaung Cheng) [`03a6ddc`](https://github.com/felixmosh/bull-board/commit/03a6ddc522d981bab108be5d727016057569717a)
- remove debug log (Shaung Cheng) [`c9c1b3a`](https://github.com/felixmosh/bull-board/commit/c9c1b3aac262ac05653fd472932a192625b1581f)
- bring in page size state hook, and replace hard coded page size (Shaung Cheng) [`164e391`](https://github.com/felixmosh/bull-board/commit/164e391acd486e82c73fc65f9db59293f563482c)
- Merge pull request #107 from rivernews/pagination (Vitor Capretz) [`21a3329`](https://github.com/felixmosh/bull-board/pull/107)
### [v0.8.0](https://github.com/felixmosh/bull-board/compare/v0.6.0...v0.8.0)

> 2020-06-01

### Other Changes
- bump version (Vitor Capretz) [`6eedf16`](https://github.com/felixmosh/bull-board/commit/6eedf16ec43b1c2c166c1a49fc173e42bae6f9ad)
- Merge pull request #106 from epoberezhny/feature/fix-redis-info (Vitor Capretz) [`33de4b4`](https://github.com/felixmosh/bull-board/pull/106)
### [v0.6.0](https://github.com/felixmosh/bull-board/compare/v0.5.0...v0.6.0)

> 2019-12-05

### Refactoring
- clean all endpoint (@ex7r3me) [`2b1a9a3`](https://github.com/felixmosh/bull-board/commit/2b1a9a3ade4c1135b16f74a31ed00547d1a2e90c)

### Other Changes
- add: clean all for failed jobs (@ex7r3me) [`7df92fe`](https://github.com/felixmosh/bull-board/commit/7df92fed0f9fd895113a5b93bac90cf41509033b)
- Merge pull request #42 from vcapretz/version-6-release (Vitor Capretz) [`b32913d`](https://github.com/felixmosh/bull-board/pull/42)
- Merge pull request #39 from ex7r3me/master (Vitor Capretz) [`425eec5`](https://github.com/felixmosh/bull-board/pull/39)
### [v0.5.0](https://github.com/felixmosh/bull-board/compare/v0.4.0...v0.5.0)

> 2019-10-31

### Other Changes
- Update README.md (Vitor Capretz) [`ad81d47`](https://github.com/felixmosh/bull-board/commit/ad81d47af8101739ca7bcb34665b7cbb6310c3ef)
- Merge pull request #35 from vcapretz/bump-package-version (Vitor Capretz) [`68a9f7e`](https://github.com/felixmosh/bull-board/pull/35)
- Merge pull request #34 from Eywek/feat/proxy-support (Vitor Capretz) [`a76c316`](https://github.com/felixmosh/bull-board/pull/34)
- Merge pull request #31 from sousandrei/master (Vitor Capretz) [`3f5eb90`](https://github.com/felixmosh/bull-board/pull/31)
### [v0.4.0](https://github.com/felixmosh/bull-board/compare/v0.3.0...v0.4.0)

> 2019-10-14

### Other Changes
- Remove add function according to code review (Sven E. Stolk) [`d02aadc`](https://github.com/felixmosh/bull-board/commit/d02aadc70d3dfe40efcfaceb5673e624f490221c)
- Merge pull request #30 from vcapretz/release-0.4 (Vitor Capretz) [`c69afa7`](https://github.com/felixmosh/bull-board/pull/30)
- Merge pull request #28 from sestolk/add-setter-functions (Vitor Capretz) [`f8fc76d`](https://github.com/felixmosh/bull-board/pull/28)
### [v0.3.0](https://github.com/felixmosh/bull-board/compare/v0.2.0...v0.3.0)

> 2019-10-05

### Other Changes
- Made progress (Alex Ross) [`03a4fc6`](https://github.com/felixmosh/bull-board/commit/03a4fc6034557725c26dce71760a691cd93f5999)
- Finished feature (Alex Ross) [`14d77d0`](https://github.com/felixmosh/bull-board/commit/14d77d0c927dbc5179454ce4ef0eb65260c8e6ee)
- Began testing (Alex Ross) [`1269d2c`](https://github.com/felixmosh/bull-board/commit/1269d2c4a145c09c1906dbc7334ce238372290b8)
- Merge pull request #25 from vcapretz/update-version-0.3 (Vitor Capretz) [`826fbad`](https://github.com/felixmosh/bull-board/pull/25)
- Merge pull request #23 from alexleroyross/delay-time (Vitor Capretz) [`d719181`](https://github.com/felixmosh/bull-board/pull/23)
- Merge pull request #20 from vcapretz/fix-percentage-value-style (Vitor Capretz) [`b7fc9a2`](https://github.com/felixmosh/bull-board/pull/20)
- Merge pull request #19 from vcapretz/fix-css-wrap (Vitor Capretz) [`8932317`](https://github.com/felixmosh/bull-board/pull/19)
- job-progress: fix percentage value when gt 100 (Vitor Capretz) [`a66144a`](https://github.com/felixmosh/bull-board/commit/a66144a2c0a5b631233117b4eb2928f034c9c8d4)
### [v0.2.0](https://github.com/felixmosh/bull-board/compare/v0.1.1...v0.2.0)

> 2019-09-24

### Other Changes
- Created Clean Jobs Button (Alex Ross) [`6e2cfc6`](https://github.com/felixmosh/bull-board/commit/6e2cfc6b00f25e2eb814567c850c3226ed9c083f)
- Added clean all option? (Alex Ross) [`dee8ea6`](https://github.com/felixmosh/bull-board/commit/dee8ea63e84c1d294c4564bde839a9e9df317b09)
- Merge pull request #18 from alexleroyross/clean_jobs (Vitor Capretz) [`e54ac6f`](https://github.com/felixmosh/bull-board/pull/18)
- Merge pull request #21 from vcapretz/readme-badges (Vitor Capretz) [`dd46cf5`](https://github.com/felixmosh/bull-board/pull/21)
### [v0.1.1](https://github.com/felixmosh/bull-board/compare/v0.1.0...v0.1.1)

> 2019-09-12

### Other Changes
- validate the existance of stats before formatting or rendering (Erik Engervall) [`c5305cf`](https://github.com/felixmosh/bull-board/commit/c5305cf3c87e2667de1a31ded049367d5349859e)
- stats-display: check specifically for total memory and handle it if undefined (Vitor Capretz) [`f130e29`](https://github.com/felixmosh/bull-board/commit/f130e2996cd194914fc7282fd101b0bbcda9b55b)
- Update readme to provide example for QueueOptions pass-through (Kody Peterson) [`fa5deae`](https://github.com/felixmosh/bull-board/commit/fa5deaec712231a2815241fa43fcff81471382df)
- Merge pull request #14 from vcapretz/validate-stats-before-usage (Vitor Capretz) [`0ed5ed8`](https://github.com/felixmosh/bull-board/pull/14)
- Merge pull request #11 from kody-abe/patch-1 (Erik Engervall) [`ff9d803`](https://github.com/felixmosh/bull-board/pull/11)
- Merge pull request #13 from vcapretz/add-code-of-conduct (Vitor Capretz) [`85d438a`](https://github.com/felixmosh/bull-board/pull/13)
### [v0.1.0](https://github.com/felixmosh/bull-board/compare/v0.0.6...v0.1.0)

> 2019-09-03

### Chores
- add concurrently lib (Vitor Capretz) [`3d1a9c2`](https://github.com/felixmosh/bull-board/commit/3d1a9c2c77e2583d922b1329daf344d71c9e13da)

### Other Changes
- introduced dockest & jest (Erik Engervall) [`a79e0e8`](https://github.com/felixmosh/bull-board/commit/a79e0e803ef00ef2bf9c7f1332005cb3b3fb6b62)
- css: remove pre tag formatting (Vitor Capretz) [`df577c2`](https://github.com/felixmosh/bull-board/commit/df577c2c914233640d56e1dfc1e478880fbed9af)
- Merge pull request #10 from vcapretz/replace-highlight-lib (Vitor Capretz) [`f671e31`](https://github.com/felixmosh/bull-board/pull/10)
- Merge pull request #7 from vcapretz/Add-tests-#2 (Vitor Capretz) [`763297a`](https://github.com/felixmosh/bull-board/pull/7)
### v0.0.6

> 2019-08-30

### Chores
- fix packages and npm stuff (Vitor Capretz) [`c143e88`](https://github.com/felixmosh/bull-board/commit/c143e88f94c6120ad9e32c87c63867299fcf48bc)

### Other Changes
- first commit (Vitor Capretz) [`ff0c000`](https://github.com/felixmosh/bull-board/commit/ff0c0009708abb5f28b26b7d35e7ac67f4e461f4)
- package-name: rename to bulls-eye (Vitor Capretz) [`37542ca`](https://github.com/felixmosh/bull-board/commit/37542ca51fb8c5f1f7982c9130c732671e659eae)
- Merge pull request #1 from vcapretz/readme-improvements (Vitor Capretz) [`29d4dd0`](https://github.com/felixmosh/bull-board/pull/1)
