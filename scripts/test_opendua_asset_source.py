import base64
import io
import pathlib
import subprocess
import tempfile
import unittest
import urllib.request
import zipfile

class OpenDuaAudio(unittest.TestCase):
    def test_source_tracks(self):
        base = 'https://audio.opendua.org/hisn/v0.0.2/collections/'
        albums = {
            'pilgrims-announcement-of-his-arrival-for-hajj-or-umrah': {'OD-233': 'talbiya'},
            'entering-the-mosque': {'OD-020': 'mosquee'},
            'while-standing-at-safa-and-marwah': {
                'OD-236-1': 'safa-approche', 'OD-236-2': 'safa-qibla', 'OD-236-3': 'safa-marwa'
            }
        }
        with tempfile.TemporaryDirectory() as tmp:
            for album, tracks in albums.items():
                request = urllib.request.Request(base + album + '.zip', headers={'User-Agent': 'Rafik-el-Omra build/1.0'})
                with urllib.request.urlopen(request, timeout=18) as response:
                    archive = zipfile.ZipFile(io.BytesIO(response.read(2000000)))
                for track, name in tracks.items():
                    item = next(p for p in archive.namelist() if pathlib.Path(p).name == track + '.mp3')
                    source = pathlib.Path(tmp, track + '.mp3')
                    source.write_bytes(archive.read(item))
                    dest = pathlib.Path(tmp, name + '.mp3')
                    subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', str(source),
                                    '-ac', '1', '-ar', '24000', '-b:a', '24k', str(dest)], check=True)
                    encoded = base64.b64encode(dest.read_bytes()).decode()
                    for index in range(0, len(encoded), 14000):
                        print('OPENDUA_ASSET', name, index, encoded[index:index+14000])
