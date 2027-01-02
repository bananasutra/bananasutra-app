"""Run: python3 pipelines/sc/test_song_cap.py"""
import unittest
from build_sc_final_v4 import split_by_song_cap


def t(i, plays, song='L-1', **k):
    return {'track_id': str(i), 'play_count': str(plays), 'like_count': '0', 'lyrics_id': song, **k}


class SongCap(unittest.TestCase):
    def ids(self, rows, n=2):
        return [r['track_id'] for r in split_by_song_cap(rows, n)[0]]

    def test_keeps_best_per_song_and_never_empties_a_song(self):
        self.assertEqual(self.ids([t(1, 300), t(2, 500), t(3, 400), t(4, 10, 'L-2')]), ['2', '3', '4'])

    def test_likes_count_40_plays(self):
        self.assertEqual(self.ids([t(1, 300, like_count='9'), t(2, 500), t(3, 400)]), ['1', '2'])

    def test_exceptions_stay(self):
        rows = [t(1, 900), t(2, 800), t(3, 400, fav_track='checked'), t(4, 400, suno_url='x'),
                t(5, 400, vid_match='close'), t(6, 400, vid_match='weak')]
        self.assertEqual(self.ids(rows), ['1', '2', '3', '4', '5'])
        self.assertEqual(self.ids([t(1, 3000), t(2, 2000), t(3, 1000)]), ['1', '2', '3'])

    def test_no_song_is_kept(self):
        self.assertEqual(self.ids([t(1, 9, ''), t(2, 8, ''), t(3, 7, '')]), ['1', '2', '3'])


if __name__ == '__main__':
    unittest.main()
