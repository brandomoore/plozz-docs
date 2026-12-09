# Name movies, episodes, and artwork

For reliable matching, include the title and release year for movies, and the show name, season, and episode number for TV. Pick a consistent style that's easy for you to read. Plozz recognizes several ways to write those details on [any supported network share](/network-shares/); the examples below aren't required templates.

## Name a movie

Both `Arrival (2016).mkv` and `Arrival.2016.mkv` give Plozz the title and year. The year helps distinguish remakes; the parentheses are optional. A separate movie folder is handy if you want to use short artwork names:

```
Movies/
  Arrival (2016)/
    Arrival (2016).mkv
    poster.jpg
    fanart.jpg
    logo.png
```

Several movies can also share one folder. To give each movie its own poster, copy the video's *whole* name up to the extension: `Arrival (2016) [1080p].mkv` pairs with `Arrival (2016) [1080p].jpg`. For its backdrop or logo, add `-fanart` or `-clearlogo` to that same name before the image extension.

## Name a TV episode

`Dark.S01E01.mkv` and `Dark 1x01.mkv` both identify season 1, episode 1 of *Dark*. Plozz also recognizes `Season 1 Episode 1`. The episode title is optional, and the show name can come from the folder instead: `Dark/Season 01/S01E01.mkv`.

Here's one way to add a show poster, season poster, and episode thumbnail:

```
TV Shows/
  Dark/
    poster.jpg
    Season 01/
      poster.jpg
      Dark - S01E01 - Secrets.mkv
      Dark - S01E01 - Secrets.jpg
```

The outer poster belongs to the show; the inner one belongs to season 1. You can also put `season 1-poster.jpg` in the show folder. Show backdrops and logos go beside the show poster as `fanart.jpg` and `logo.png`. The image named after the episode is its thumbnail; `Dark - S01E01 - Secrets-thumb.jpg` works too.

## Choose an image format

Use JPEG (`.jpg` or `.jpeg`), PNG (`.png`), or WebP (`.webp`). Choose a portrait image for a poster, a wide image for a backdrop, and a transparent PNG for a logo.

Already have `.tbn` files? Keep them if they contain JPEG, PNG, or WebP images. To use a HEIC or GIF, convert the image; changing the extension isn't enough.

## Optional renamer examples

Plozz reads the resulting filenames, not your renamer settings. If you already use a renamer, keep any quality or release tags you rely on. For `.mkv` files, two example patterns are:

- [Radarr](https://wiki.servarr.com/radarr/settings#movie-naming), *Standard Movie Format*: `{Movie CleanTitle} ({Release Year})` produces `Arrival (2016).mkv`.
- [Sonarr](https://wiki.servarr.com/sonarr/settings#episode-naming), *Standard Episode Format*: `{Series Title} - S{season:00}E{episode:00} - {Episode Title}` produces `Dark - S01E01 - Secrets.mkv`.

## Check a naming pattern

Try the pattern on one title before renaming a whole library. For example, `01.mkv` alone doesn't identify a show, but `Dark - S01E01.mkv` does. If an image is named after the video, update its name too. [Rescan the share](/network-shares/#find-files-and-refresh), then open the movie and check its title and year, or open the show and check that the episode appears in the expected season with the right number.

If only the picture is wrong, check the image's folder, filename, and format, then check whether your profile [prefers library artwork](/artwork/#choose-the-main-source). An online image can fill in when local art is missing or unreadable.
