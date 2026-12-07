---
title: "Post template: how research notes render on this site"
description: "A draft template showing every formatting feature available to blog posts: headings, code, equations, figures, tables and references. Copy this file to start a new post."
date: 2026-12-04
category: "Technical Tutorials"
tags: ["Template", "Writing"]
draft: true
math: true
references:
  - "Author, A. (Year). Title of the work. Journal or venue. https://doi.org/..."
  - "Organisation. (Year). Title of the report. https://..."
---

This file is a **template**, not a published article. It is marked `draft: true`, so it never appears on the live site. Copy it to a new file in `src/content/blog/`, change the front matter, set `draft: false`, and write.

## Headings build the table of contents

Every second-level (`##`) and third-level (`###`) heading appears in the table of contents beside the article. Keep headings short and descriptive.

### A sub-section

Paragraphs use a comfortable reading width. Use **bold** for key terms, *italics* for emphasis and [links](https://github.com/alaminmagaga) for sources.

> Block quotes work well for a key idea or a short quotation with its source.

## Code with syntax highlighting

Fenced code blocks are highlighted at build time, so no JavaScript is sent to readers.

```python
from catboost import CatBoostClassifier
from sklearn.metrics import roc_auc_score

model = CatBoostClassifier(iterations=500, depth=6, verbose=False)
model.fit(X_train, y_train)
print("ROC-AUC:", roc_auc_score(y_test, model.predict_proba(X_test)[:, 1]))
```

## Equations

Set `math: true` in the front matter. Inline maths such as $\hat{y} = \sigma(w^\top x + b)$ sits in the text, and display equations get their own line:

$$
\text{logit}\big(P(Y=1)\big) = \beta_0 + \sum_{k=1}^{K} \beta_k x_k
$$

## Tables

| Model | Metric | Value |
| --- | --- | --- |
| Model A | ROC-AUC | 0.00 |
| Model B | ROC-AUC | 0.00 |

## Figures

Put images in `src/assets/blog/` and reference them with a relative path, for example `![Alt text describing the chart](../../assets/blog/figure.png)`. Always write alt text that explains what the figure shows.

## References

List sources in the `references` field of the front matter. They appear in a numbered list at the end of the post.
