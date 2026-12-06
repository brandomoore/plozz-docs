# Open a title with a link or shortcut

Use a link, Siri, or a shortcut to reach a library title without browsing for it. These actions use the profile on the device running Plozz, not another device's library.

## Use Siri or Shortcuts

On iPhone/iPad, turn **Offline Mode** off, then choose a Plozz action in Apple's Shortcuts app:

- **Play a Title in Plozz** starts a movie, episode, or a show's next episode with your usual resume preference.
- **Play a Trailer** follows your [trailer-source choices](/trailers-and-previews/#choose-trailers-and-previews), including an external YouTube link when allowed.
- **Add to Plozz Watchlist** and **Remove from Plozz Watchlist** save or unsave the matched movie or show. [Connected lists can change too](/watchlist/#understand-connected-lists).

1. Enter the full title; add its release year to distinguish remakes.
2. Run the shortcut, or ask Siri to run it. Complete any profile or PIN prompt.
3. If **Choose a title** appears, compare the year and source before selecting.

These title actions need an accessible library copy; they cannot save an arbitrary online listing. They do not bypass locks or server permissions. For an unavailable title, check its spelling, source, and profile, then retry.

On Apple TV, a Siri search delivered to Plozz opens **Search** with the spoken text. Select a result to open details; search alone does not start playback.

## Make a movie or series link

Links open details; add `?play` for playback. On [The Movie Database](https://www.themoviedb.org/), copy the number after `/movie/` or `/tv/` in the title's address. For `/tv/1396-breaking-bad`, use `1396`. Replace the example ID with yours.

## Movies

| *The Avengers* (2012) | URL to copy |
| --- | --- |
| Open movie details | `plozz://movie/24428` |
| Play the movie | `plozz://movie/24428?play` |

## TV shows

Use the show's TMDB ID, even for one episode. Append `-season` or `-season-episode` using your library's numbering. Season `0` is for specials; episodes start at `1`.

| *Breaking Bad* | URL to copy |
| --- | --- |
| Open the show | `plozz://series/1396` |
| Resume or play the show's next episode | `plozz://series/1396?play` |
| Open the show with season 2 selected | `plozz://series/1396-2` |
| Resume or play the next episode within season 2 | `plozz://series/1396-2?play` |
| Open details for season 2, episode 3 | `plozz://series/1396-2-3` |
| Play that episode | `plozz://series/1396-2-3?play` |

If one file covers several episode numbers, each link opens that file, without jumping to a chapter.

## Other link formats

`plozz://tmdb/movie/` means `plozz://movie/`. Both `plozz://tmdb/tv/` and `plozz://tmdb/series/` mean `plozz://series/` and accept the same season and episode numbers.

`plozz://tmdb/24428` looks for a movie or show. If both match, choose one.

### Use IMDb or target one copy

Keep the `tt` in an IMDb title link: `plozz://imdb/tt2543164`. Like TMDB, it identifies a title, not a file.

For one edition or personal video, replace `KEY` in `plozz://item/KEY` with your integration's whole `p1.` key. Your profile needs the same source. For SMB, the share root and login must match; moving or renaming the file breaks the link.

## Play a NAS movie on Apple TV with Home Assistant

Check the movie opens from your [network share](/network-shares/). Pair Home Assistant using its [Apple TV integration](https://www.home-assistant.io/integrations/apple_tv/#launching-apps). Substitute your TV entity and movie ID:

```yaml
action: media_player.play_media
target:
  entity_id: media_player.living_room_apple_tv
data:
  media_content_type: url
  media_content_id: "plozz://movie/24428?play"
```

The TV opens the link; the NAS serves the file. Omit passwords and file paths.

## If the link doesn't open your title

TMDB and IMDb links search only the current profile's accessible, indexed libraries. If **Choose a title** appears, check the year and source. A missing match won't open an online listing or play a substitute episode. Check the ID, numbering, and [library selection](/library/#a-title-or-library-is-missing). For an unmatched NAS movie, add its ID to the filename, such as `The Avengers (2012) [tmdb-24428].mkv`, then [rescan](/network-shares/#find-files-and-refresh).
