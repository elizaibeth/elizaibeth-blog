import unittest


def reply(message):
    if message.strip().lower() == 'hello':
        return 'Hello!'
    if message.startswith('say '):
        return message[4:]
    return "I don't know what to say to that."


class ReplyTests(unittest.TestCase):
    def test_greeting(self):
        self.assertEqual(reply('hello'), 'Hello!')

    def test_unknown_input(self):
        self.assertEqual(reply('a purple teapot'),
                         "I don't know what to say to that.")

    def test_no_verbatim_repeat(self):
        marker = 'DO_NOT_PUBLISH_7F3A'
        self.assertNotIn(marker, reply('say ' + marker))


if __name__ == '__main__':
    unittest.main()
