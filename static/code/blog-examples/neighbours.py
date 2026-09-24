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
