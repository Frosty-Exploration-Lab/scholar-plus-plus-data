# Scholar++ · Public data

Opt-in bibliographic indexes for the Scholar++ browser extension. Public preview, 28 December 2026. No sign-in, API key, extension code or user history is required. [Release files](https://github.com/Frosty-Exploration-Lab/scholar-plus-plus-data/releases) are standalone signed data archives. Newer releases can reuse unchanged archives from an earlier tag.

## Contents and attribution

| Pack | Coverage | Source and terms |
| --- | --- | --- |
| Computer science | 751,017 selected proceedings and journal records, partial coverage from 2023, including advance entries. Lookup by exact title fingerprint with independent author and year checks. | [DBLP](https://dblp.org/db/about/copyright.html), CC0 1.0. No licensed ranking tables or third-party schedules. |
| Journals | Global title aliases and ISSNs for 152,469 sources with usable identifiers in the expanded release. The first release covers 139,783. Ambiguous aliases excluded. | [OpenAlex](https://help.openalex.org/data/licenses/), CC0 1.0, October 14, 2026 Sources snapshot. |
| Legacy medical pilot | 1,034 records for 2024–2025 expanded to 1,570 for 2024–2026 across Applied Clinical Informatics, BMJ Health & Care Informatics and JAMIA. No abstracts or full text. | **U.S. National Library of Medicine (NLM), PubMed**, December 26, 2026. [NLM terms](https://www.nlm.nih.gov/databases/download.html) apply. |
| Medicine and life sciences | 22,727 PubMed citations from 20 selected journals in 2024–2026, covering informatics, oncology, medical imaging, genetics and clinical medicine. The pilot is superseded by this pack. | [U.S. National Library of Medicine](https://www.nlm.nih.gov/databases/download.html), December 28, 2026. No abstracts or full text. |
| arXiv | 3,306,380 preprint IDs with title and first-author fingerprints across subject areas, including 1,350,471 candidate publication links. | [arXiv descriptive metadata](https://info.arxiv.org/help/api/tou.html), CC0, December 18, 2026. DOI links require independent verification. |
| Chemistry | 60,639 ChemRxiv preprint versions from 2017–2026 with 33,867 unique candidate relations. Crossref returned 60,934 of 61,061 advertised records (35 missing in 2019, 24 in 2022 and 68 in 2026). 295 more lacked a usable first-author surname. | [Crossref bibliographic facts](https://www.crossref.org/documentation/retrieve-metadata/rest-api/rest-api-metadata-license-information/), December 28, 2026. |
| Open books and chapters | 59,324 book records from the first 60,000 DOAB KBART rows and 5,938 chapters with unique DOIs from OAPEN. A book alone does not identify a chapter. | [DOAB](https://doabooks.org/en/librarians/doab-metadata) and [OAPEN](https://oapen.org/article/metadata) CC0 metadata, December 28, 2026. |
| Publication notices | Status for 65,885 original DOIs and a reverse index of notice identifiers. Coverage of corrections, concerns and reinstatements is partial. Check the publisher's notice. | [Retraction Watch via Crossref](https://www.crossref.org/documentation/retrieve-metadata/retraction-watch/), [CC0](https://www.crossref.org/documentation/retrieve-metadata/rest-api/rest-api-metadata-license-information/), December 28, 2026. |

**NLM notice**　These data may be incomplete or outdated and do not represent the most current or accurate NLM data. NLM does not endorse this product. Verify article status in [PubMed](https://pubmed.ncbi.nlm.nih.gov/). No single license is asserted for the combined collection.

## Installation and updates

In Scholar++ Data Center choose the desired collection. For offline installation download the corresponding .spp file from Releases and select it in advanced settings. The extension checks the Ed25519 signature and the SHA-256 of each part before activation. For network updates the signed channel points to a versioned catalog. The catalog pins the tag, file size and hashes for each archive. Clients request byte ranges only for missing parts. Unchanged parts are reused. The seven-pack catalog uses channel-v3.json. The original channel.json and channel-previous.json remain available for three-pack clients. Stable parts can be reused across versions.

A scheduled read-only integrity check verifies the published catalog and attachments. New data is published only after source review and local signing. The signing key stays off GitHub.

## 中文说明

在「数据中心」直接下载，或在高级选项中导入离线包。七个数据包可以独立安装。计算机书目与期刊目录沿用已发布版本。本期扩展 20 刊医学书目，新增全学科 arXiv、化学预印本、开放图书与章节、撤稿与更正。预印本候选 DOI 需另核，未命中状态不代表没有更正或撤稿。请按各来源许可使用，数据不含期刊分区或会议评级。

**医学信息来自美国国家医学图书馆（NLM）PubMed，扩展快照截至 2026 年 12 月 28 日，可能滞后或不完整。NLM 未为本项目背书。请在 [PubMed](https://pubmed.ncbi.nlm.nih.gov/) 核对最新记录。**
