---
title: "words with neighbours"
date: 2014-02-09
draft: true
categories: ["Tech", "Code"]
tags: ["ai", "nlp", "word2vec"]
---

I want to see which words a vector model puts next to LIKE before letting it anywhere near a chatbot pattern.

[Word2vec](https://arxiv.org/abs/1301.3781) learns word representations from text. Once the vectors have been trained, comparing them is fairly small amounts of maths. You can do that part without installing a machine-learning library.

This reads the plain-text word2vec format: word count and dimensions on the first line, then a word and its numbers on each remaining line. It won't read the binary version. Save it as `neighbours.py`.

```python
import math
import sys


def unit(values):
    length = math.sqrt(sum(x * x for x in values))
    if length == 0:
        raise ValueError('Cannot compare a zero vector')
    return [x / length for x in values]


def load_vectors(filename):
    vectors = {}
    with open(filename, encoding='utf-8') as source:
        count, dimensions = map(int, source.readline().split())
        for line in source:
            word, *numbers = line.split()
            if len(numbers) != dimensions:
                raise ValueError('Wrong vector length for ' + word)
            vectors[word] = unit([float(x) for x in numbers])
    if len(vectors) != count:
        raise ValueError('Word count does not match the header')
    return vectors


def neighbours(vectors, word, limit=5):
    if word not in vectors:
        raise ValueError('Word missing from vocabulary: ' + word)
    query = vectors[word]
    scores = [
        (sum(a * b for a, b in zip(query, vector)), other)
        for other, vector in vectors.items() if other != word
    ]
    return sorted(scores, reverse=True)[:limit]


if __name__ == '__main__':
    vectors = load_vectors(sys.argv[1])
    for score, word in neighbours(vectors, sys.argv[2]):
        print('{:.3f} {}'.format(score, word))
```

It divides each vector by its length, then takes the dot product of two normalised vectors. That gives cosine similarity. Sorting those scores puts the closest words first; the query word itself is left out.

To check the script, save this as `example.vec`. These four vectors are deliberately made up, not output from a trained model. HATE is close to LIKE because I have put it there.

```text
4 2
like 1 0
love 0.9 0.1
hate 0.8 0.2
chair 0 1
```

```sh
python3 neighbours.py example.vec like
```

Output:

```text
0.994 love
0.970 hate
0.000 chair
```

The calculation is quite happy with HATE. It has no instruction saying “only give me words I can swap into this sentence”. With real vectors the neighbours depend on the training text; a high score still isn't permission to rewrite an AIML pattern.

For an alias I have actually chosen, the AIML can stay explicit:

```xml
<category>
  <pattern>I LOVE HOUSE MUSIC</pattern>
  <template><srai>I LIKE HOUSE MUSIC</srai></template>
</category>
```

That redirects to an existing `I LIKE HOUSE MUSIC` category. There is no equivalent rule for HATE, and `I DON'T LIKE HOUSE MUSIC` shouldn't end up there either.

Replace `example.vec` with a trained text export to inspect real neighbours. This little script loads the whole file into memory and sorts every candidate, so start with a small export. It also uses the spelling in the file exactly: `LIKE` and `like` are different keys.

[Download the script](/code/blog-examples/neighbours.py) and [sample vectors](/code/blog-examples/example.vec).
