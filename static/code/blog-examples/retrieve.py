from sklearn.feature_extraction.text import TfidfVectorizer

# Tiny invented manual: each entry keeps its source ID.
passages = [
    ('charging', 'Charge the robot using its dock.'),
    ('stopping', 'Press the red stop button to halt movement.'),
    ('cleaning', 'Clean the camera lens with a dry cloth.'),
]

vectorizer = TfidfVectorizer(stop_words='english')
matrix = vectorizer.fit_transform([text for _, text in passages])


def retrieve(question):
    query = vectorizer.transform([question])
    if query.nnz == 0:
        return None
    # TF-IDF rows are unit length by default: dot product = cosine.
    scores = (matrix @ query.T).toarray().ravel()
    index = int(scores.argmax())
    source, text = passages[index]
    return source, text, float(scores[index])


if __name__ == '__main__':
    for question in ['How do I charge the robot?',
                     'How do I replenish its battery?']:
        print(question)
        result = retrieve(question)
        if result is None:
            print('  No matching words. Ask a person.')
        else:
            source, text, score = result
            print('  [{}] {:.3f}: {}'.format(source, score, text))
