---
'@clickhouse/click-ui': patch
---

Components that draw only icons, such as `Button`, `Toast`, `Dialog`, `Alert`, `TextField` and `Table`, and `ClickUIProvider` no longer import the flag, logo and payment images. An app that uses `ClickUIProvider` and `Button` now bundles about 230 KB less gzipped JavaScript. `Icon`, `IconButton` and the components whose `icon` prop accepts any image name still draw every image set.

A prop typed `IconName`, for example `iconLeft` on `Button`, now draws only icons. A flag, logo or payment name there, which TypeScript already refuses, renders nothing.

Visual: unchanged.
