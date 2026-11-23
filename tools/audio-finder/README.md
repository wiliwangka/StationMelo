# Audio finder

Looks up YouTube candidates for every station melody or announcement the site is still missing, and writes a
spreadsheet of links to review. It does not download anything: the recordings belong to their uploaders, so ask
them before using a clip, and track that in the spreadsheet's "permission asked?" column.

Input is the audio audit CSV (`audio-audit/missing-audio-all-lines.csv` in the project folder). Rows whose file now
exists in the repo are skipped.

```sh
# With a YouTube Data API key (free, Google Cloud console > YouTube Data API v3)
YOUTUBE_API_KEY=... python3 tools/audio-finder/audio_finder.py \
  --audit missing-audio-all-lines.csv --repo . --out audio-candidates.xlsx

# Or score results you fetched another way ({"query": [video, ...]})
python3 tools/audio-finder/audio_finder.py --audit missing-audio-all-lines.csv --repo . \
  --results-json yt-results.json --out audio-candidates.xlsx

# See the searches it would run
python3 tools/audio-finder/audio_finder.py --audit missing-audio-all-lines.csv --emit-queries queries.json
```

Each missing item gets up to 3 candidates (`--per-item`), ranked by: station name in the title (+3), a melody or
announcement keyword (+2), line name (+1), a video covering many stations (+1), and minus 4 for covers and remakes
(MIDI, piano, 仮想導入, train games). Needs `openpyxl`.
