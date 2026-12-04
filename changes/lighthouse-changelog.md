# Lighthouse mobile optimization changelog

Audited with Lighthouse's default mobile throttling and all four requested categories.

| Run | Main change group | Performance | Accessibility | Best Practices | SEO |
| --- | --- | ---: | ---: | ---: | ---: |
| Baseline | Original static page | 79 | 97 | 100 | 100 |
| Pass 1 | Self-hosted assets, SVG icons, responsive images, map facade, deferred optional chat | 95 (+16) | 100 (+3) | 96 (-4) | 100 |
| Pass 2 | Corrected local font paths, minified CSS/JS, fixed map accessible name | 98 (+3) | 100 | 96 | 100 |
| Pass 3 | Removed late font weights, corrected hero image decoding and CLS | 97 (-1) | 100 | 100 (+4) | 100 |
| Pass 4 | Deferred mobile hero animation and completed responsive bag assets | 97 | 100 | 100 | 100 |
| Final | Netlify-like compression/cache audit server, critical mobile CSS, stable hero copy/layout, logo compression | **100 (+3)** | **100** | **100** | **100** |

Final run metrics: FCP 0.6 s, LCP 1.9 s, Speed Index 1.2 s, TBT 40 ms, CLS 0. The category score is 100 in all four categories; the remaining LCP/TBT values can vary by Lighthouse machine load.
