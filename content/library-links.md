# Open a title with a link

Use a shortcut or home automation to open a title in your Plozz library, or start watching it.

Open the URL on the iPhone, iPad, or Apple TV running Plozz. Try details first, then append `?play` to request playback with your usual resume preference.

## Make a movie or series link

| What you want | URL to copy |
| --- | --- |
| Open *The Avengers* (2012) | `plozz://movie/24428` |
| Play the movie | `plozz://movie/24428?play` |
| Open *Breaking Bad* | `plozz://series/1396` |
| Select season 2 | `plozz://series/1396-2` |
| Resume or play the next playable episode within season 2 | `plozz://series/1396-2?play` |
| Open season 2, episode 3 | `plozz://series/1396-2-3` |
| Play that episode | `plozz://series/1396-2-3?play` |

On [The Movie Database](https://www.themoviedb.org/), use the number after `/movie/` or `/tv/` in the address. For example, `/tv/1396-breaking-bad` gives you `1396`. Keep the show's ID and append the numbers from your library. Season `0` is for specials; episodes start at `1`.

The longer prefixes work the same way: `plozz://tmdb/movie/` means `plozz://movie/`, and `plozz://tmdb/tv/` or `plozz://tmdb/series/` means `plozz://series/`.

If your library lists one file for several episode numbers, each of those numbers opens the same file. The link doesn't jump to a chapter.

## Use IMDb or target one copy

Keep the `tt` in an IMDb ID: `plozz://imdb/tt2543164`. Like TMDB, this identifies a title rather than a file.

For one edition or a personal video, replace `KEY` in `plozz://item/KEY` with your integration's whole `p1.` key. The profile needs access to the same source. For SMB, the share root and login must match; moving or renaming the file breaks the link.

## Play a NAS movie on Apple TV with Home Assistant

Open the movie in Plozz from your [network share](/network-shares/). Pair Home Assistant with the TV using its [Apple TV integration](https://www.home-assistant.io/integrations/apple_tv/#launching-apps). Replace the TV entity and movie ID:

```yaml
action: media_player.play_media
target:
  entity_id: media_player.living_room_apple_tv
data:
  media_content_type: url
  media_content_id: "plozz://movie/24428?play"
```

The TV opens the link; the NAS serves the file. No password or file path is needed in the URL.

## If the link doesn't open your title

TMDB and IMDb links search only the current profile's accessible, indexed libraries. If **Choose a title** appears, check the year and source. A missing match won't open an online listing or play a substitute episode. Check the ID, numbering, and [library selection](/library/#a-title-or-library-is-missing). For an unmatched NAS movie, add its ID to the filename, such as `The Avengers (2012) [tmdb-24428].mkv`, then [rescan](/network-shares/#find-files-and-refresh).
