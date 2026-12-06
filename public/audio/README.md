# Audio

Every sound the site plays is in this folder.

```
audio/
  melodies/                  every departure melody, once: <mel>.mp3 (many stations share one tune)
  announcements/
    <line-name>/             one folder per line page, named like the page (chuo-line, yamanote-line …)
      NN - <Station>.mp3     NN = the track number, two digits: 01 - Tokyo.mp3, 02 - Kanda.mp3 …
```

So each line's announcements sort in riding order, and a station's file is easy to find by its English name.

## Which file does a station play?

- **Melody**: open `public/<line-name>/line.js` and find the station. Its `mel` is the file name without `.mp3`:
  `mel: "sh1"` plays `audio/melodies/sh1.mp3`. (`old` is the station's other melody, which the ⇄ 別メロ button
  switches to, and `back` the one played when riding ◀.) The melody's name on the page comes from
  `window.MELODIES`, near the top of the same file.
- **Announcement**: `audio/announcements/<line-name>/NN - <Station>.mp3`, with the station's English name (`en`).
  NN is the station's number (`n`) unless the line's `line.js` sets `annNo` (31 lines do):
  `window.STATIONS.indexOf(s) + 1` numbers the files in the order the stations are listed,
  `21 - s.n` counts from the other end, and 山手線 makes 東京 track 31 because its recording starts at 神田.
  A station with `ann: false` has no announcement.

## Swapping a bad file

1. Put the new recording in place of the old one, with the same name. To give a station a melody another
   station already has, change its `mel` instead.
2. Run `python3 tools/bump.py`. It raises the `?v=` version on every page, so browsers that kept the old
   recording (mp3s are cached for 7 days) fetch the new one.
3. Run `npm run test:fast` in `tests/`. It checks that every file a station plays is here and named the way the
   pages look for it, and lists the files no station plays.
