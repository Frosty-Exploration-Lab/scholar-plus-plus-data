# Scholar++ · Public data

Opt-in bibliographic indexes for the Scholar++ browser extension. Public preview, 28 December 2026. No sign-in, API key, extension code or user history is required. [Release files](https://github.com/Frosty-Exploration-Lab/scholar-plus-plus-data/releases) are standalone signed data archives. Newer releases can reuse unchanged archives from an earlier tag.

## Contents and attribution

| Pack | Coverage | Source and terms |
| --- | --- | --- |
| Computer science | 751,017 selected proceedings and journal records, partial coverage from 2023, including advance entries. Lookup by exact title fingerprint with independent author and year checks. | [DBLP](https://dblp.org/db/about/copyright.html), CC0 1.0. No licensed ranking tables or third-party schedules. |
| Journals | Global title aliases and ISSNs for 152,469 sources with usable identifiers in the expanded release. The first release covers 139,783. Ambiguous aliases excluded. | [OpenAlex](https://help.openalex.org/data/licenses/), CC0 1.0, October 14, 2026 Sources snapshot. |
| Medical informatics | 1,034 records for 2024–2025 expanded to 1,570 for 2024–2026 across Applied Clinical Informatics, BMJ Health & Care Informatics and JAMIA. No abstracts or full text. | **U.S. National Library of Medicine (NLM), PubMed**, December 26, 2026. [NLM terms](https://www.nlm.nih.gov/databases/download.html) apply. |

**NLM notice**　These data may be incomplete or outdated and do not represent the most current or accurate NLM data. NLM does not endorse this product. Verify article status in [PubMed](https://pubmed.ncbi.nlm.nih.gov/). No single license is asserted for the combined collection.

## Installation and updates

In Scholar++ Data Center choose the desired collection. For offline installation download the corresponding .spp file from Releases and select it in advanced settings. The extension checks the Ed25519 signature and the SHA-256 of each part before activation. For network updates the signed channel points to a versioned catalog. The catalog pins the tag, file size and hashes for each archive. Clients request byte ranges only for missing parts. Unchanged parts are reused. The previous channel supports reproducible upgrade checks.

A scheduled read-only integrity check verifies the published catalog and attachments. New data is published only after source review and local signing. The signing key stays off GitHub.

## 中文说明

在「数据中心」直接下载，或在高级选项中导入离线包。计算机书目、全球期刊和医学试点可独立安装，共用数据不重复下载。请按各来源许可使用，数据不含期刊分区或会议评级。

**医学信息来自美国国家医学图书馆（NLM）PubMed，快照截至 2026 年 12 月 26 日，可能滞后或不完整。NLM 未为本项目背书。请在 [PubMed](https://pubmed.ncbi.nlm.nih.gov/) 核对最新记录。**
