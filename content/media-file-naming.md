# Name videos and artwork on a network share

For movies and TV, use names that identify the title and distinguish it from similar releases. For home videos, use names that mean something to you. These examples work on [any supported network share](/network-shares/); they aren't required templates.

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

When two shows have the same title, give each its own folder with the year the series began, such as `Dark Matter (2015)` and `Dark Matter (2024)`. For an exact match, add the show's provider ID to the folder name. For example, `Dark Matter (2024) [tvdb-393159]` identifies the 2024 series. Use the show's ID, not an episode ID.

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

Use season zero (`S00E01`) for a numbered special. For a date-based show, include the season and episode number if you know them; an air date alone doesn't reliably identify the episode. A file named `S01E01-E02` plays as one file, not two separately tracked episodes.

## Organize personal videos

When [connecting the folder](/network-shares/#connect-a-folder), choose **Personal Videos** for home movies and recordings. Group them by event, date, or whatever you'll look for later:

```
Family/
  Summer trip/
    2024-07-12 Lake walk.mov
    First swim.mp4
```

Plozz shows the folders and filenames (without the video extension). It won't look up a movie or series for these clips, even if a name contains a year or `S01E01`. Choose a separate folder for personal videos if you also want Plozz to match commercial movies or shows.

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
