# Editorial rework: first examples

The first pass was too uniform: 228 drafts, median 84 words, with 227 using three to five paragraphs. Every missing year had exactly the same category allocation. These are symptoms of writing to a quota rather than having something to post.

## What changes

- Let a music link be a music link. Remove the essay about why music matters.
- Give practical tech writing an actual example, proposed test or useful explanation. Separate an idea from a completed experiment.
- Use the archive’s specific interests and documented projects. Do not manufacture nights out, viewing memories, purchases or technical experience.
- Remove the compulsory joke or general observation at the end. Stop when the post has finished.
- Keep 20–30 posts per year as the requested overall target, but vary the subjects and timing according to what there is to say. Do not replace the current template with fixed length buckets.
- Reconsider weak topics; extra words, deliberate typos and more swearing will not supply a reason for a post.

## Rewritten examples

Six posts have now been revised, including three technical posts with executable examples. The other 222 drafts still need editorial work. The revised posts retain their dates, titles and unpublished status.

- [Derrick Carter. Again.](../content/posts/2020-01-20-derrick-carter-again.md) — [local preview](http://localhost:1313/posts/2020-01-20-derrick-carter-again/)
- [your password needs a small sacrifice](../content/posts/2023-07-21-password-game.md) — [local preview](http://localhost:1313/posts/2023-07-21-password-game/)
- [that is not how knees should work](../content/posts/2024-04-26-electric-atlas.md) — [local preview](http://localhost:1313/posts/2024-04-26-electric-atlas/)
- [the internet is not a finishing school](../content/posts/2016-03-29-tay.md) — [local preview](http://localhost:1313/posts/2016-03-29-tay/)
- [words with neighbours](../content/posts/2014-02-09-word-vectors.md) — [local preview](http://localhost:1313/posts/2014-02-09-word-vectors/)

- [could the chatbot look it up first?](../content/posts/2020-11-12-look-it-up.md) — [local preview](http://localhost:1313/posts/2020-11-12-look-it-up/)

## Code pass

The word2vec post now reads text-format vectors and computes neighbours, with explicitly invented data to check the calculation. It does not claim to train a model. The Tay post contains a deliberately failing echo regression test and the corrected implementation. The retrieval post contains a TF-IDF baseline with source IDs and a no-match example; it does not implement the RAG paper.

Downloadable copies are in `static/code/blog-examples/`. The Python blocks were checked against those files. Executed with Python 3.11.9 and scikit-learn 1.7.2: vector rankings, malformed input handling, three retrieval topics, empty/no-match queries, the expected failing test and the passing fix. Syntax was checked against the relevant historical Python versions, and the retrieval API against scikit-learn 0.23 documentation. Historical runtimes were not installed or tested. Hugo builds with the revised posts.
