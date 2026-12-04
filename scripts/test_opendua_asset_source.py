import base64
import pathlib
import subprocess
import tempfile
import unittest
import urllib.request

class OpenDuaAudio(unittest.TestCase):
    def test_source_tracks(self):
        base = 'https://audio.opendua.org/hisn/v0.0.2/'
        tracks = {'talbiya': 'OD-233', 'mosquee': 'OD-020', 'safa-approche': 'OD-236-1',
                  'safa-qibla': 'OD-236-2', 'safa-marwa': 'OD-236-3'}
        with tempfile.TemporaryDirectory() as folder:
            for name, track in tracks.items():
                with urllib.request.urlopen(base + track + '.mp3', timeout=18) as response:
                    source = pathlib.Path(folder, track + '.mp3')
                    source.write_bytes(response.read(800000))
                self.assertGreater(source.stat().st_size, 900)
                dest = pathlib.Path(folder, name + '.mp3')
                subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', str(source),
                                '-ac', '1', '-ar', '24000', '-b:a', '24k', str(dest)], check=True)
                encoded = base64.b64encode(dest.read_bytes()).decode()
                for index in range(0, len(encoded), 14000):
                    print('OPENDUA_ASSET', name, index, encoded[index:index+14000])
