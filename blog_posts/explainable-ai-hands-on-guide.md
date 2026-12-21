---
title: "Demystifying the black box: a hands-on guide to explainable AI"
date: 2026-06-09
excerpt: A model that says "90% chance of heart disease" isn't enough. Three techniques show why it said so, using an XGBoost classifier and an interactive app.
cover: explainable-ai-hands-on-guide.jpg
coverAlt: Illustration of a person exploring a glowing neural network in a neon city
tags: [Explainable AI, Responsible AI, Machine learning, Python]
techSpaghetti: https://tech-spaghetti.com/2026/06/09/demystifying-the-black-box-a-hands-on-guide-to-explainable-ai-xai/
---

In low-stakes settings, such as movie recommendations, an opaque model is acceptable. In healthcare it is dangerous. A doctor can't simply trust a prediction without asking why.

This guide trains an XGBoost classifier on heart disease data, then explains it in three ways.

## Highlights

1. **Permutation importance:** shuffle one feature at a time and see how far accuracy drops. It shows what the model values most.
2. **Partial dependence plots:** vary one feature and watch the average prediction move. They show the direction of the relationship.
3. **SHAP values:** use game theory to share a prediction fairly between features. They explain a single patient as well as the whole dataset.

The full article includes the plots, how to read them, and an interactive Streamlit app to try.
