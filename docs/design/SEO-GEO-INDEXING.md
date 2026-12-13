# SEO / GEO and indexing

Scope: all canonical URLs in the bilingual sitemap. Static HTML enrichment runs before Pages upload; source pages remain readable without JavaScript. CI validates canonical and reciprocal hreflang, language, title, description, h1, local links, and sitemap existence, generates JSON-LD and social metadata. Page-type metadata: Person, WebSite, WebPage, ProfilePage, Article, SoftwareSourceCode, CollectionPage, ItemList. No invented DOI, offers, ratings, awards, publication dates or author attribution for editorial notes. Related articles are linked from products. llms.txt is a supplementary discovery file, not a search-engine ranking or indexing guarantee.

## Search engines
- Google Search Console: https://search.google.com/search-console/ — owner must add/verify URL-prefix property https://myahlovvlad.github.io/, submit https://myahlovvlad.github.io/sitemap.xml and inspect priority URLs. No Search Console authorization is available in this session. Do not use the Indexing API for ordinary pages or obsolete sitemap ping endpoints. Google documentation: https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl
- Yandex Webmaster: https://webmaster.yandex.com/ — owner must verify site rights, add sitemap, inspect indexing status and request reindexing where appropriate. IndexNow workflow checks deployed sitemap and ownership key then submits canonical URL list after successful Pages deployment. Acceptance of notification does not imply crawl/index status. https://yandex.com/support/webmaster/en/indexing-options/index-now
- Verify actual indexing in each webmaster console. Search result counts are not reliable coverage metrics.
- Google AI visibility follows ordinary technical SEO and useful, source-linked content. https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Rich results, rankings, citations by AI and indexing are not guaranteed. No current search-console data or independent performance measurements available.

## Acceptance
PASS only after CI validates generated markup and production deploy succeeds. Inspect representative profile/article/project URLs in browser and search-console tools. Record HTTP result of IndexNow separately from indexed status. Do not report notifications as indexing. Avoid automated publishing of confidential source material.
