# Name movies, episodes, and artwork

Use the movie title and release year, or the show name and episode number. This works on every [supported network share](/network-shares/) scanned for movies or TV, not just SMB. If Plozz already finds the right titles, keep your names. Artwork is optional.

## Name a movie

Give each movie its own `Title (Year)` folder. Use the same name for the video; the year helps distinguish remakes. Here's one movie with a poster, a backdrop, and a logo:

```
Movies/
  Arrival (2016)/
    Arrival (2016).mkv
    poster.jpg
    fanart.jpg
    logo.png
```

If several movies share a folder, leave them there. Instead of `poster.jpg`, copy the video's *whole* name up to the extension: `Arrival (2016) [1080p].mkv` pairs with `Arrival (2016) [1080p].jpg`. For its backdrop or logo, add `-fanart` or `-clearlogo` to that same name before the image extension.

## Name a TV episode

Put each show in its own folder. In `S01E01`, the first number is the season and the second is the episode. Plozz also recognizes `1x01` and `Season 1 Episode 1`.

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

## Use Sonarr, Radarr, or FileBot

Enter the patterns in your renamer, not in Plozz. The examples show the results for `.mkv` videos. Keep any quality or release tags you rely on; match artwork to the name *after* renaming. If a format field is hidden in Sonarr or Radarr, show advanced settings.

### Sonarr: standard episodes

In [Sonarr's Media Management settings](https://wiki.servarr.com/sonarr/settings#episode-naming), enable *Rename Episodes*. Set *Standard Episode Format* to:

`{Series Title} - S{season:00}E{episode:00} - {Episode Title}`

Result: `Dark - S01E01 - Secrets.mkv`. This filename pattern is for standard episodes, not date-based or absolute numbering. For the folders above, use `{Series Title}` for *Series Folder Format* and `Season {season:00}` for *Season Folder Format* with season folders enabled.

### Radarr: movies

In [Radarr's Media Management settings](https://wiki.servarr.com/radarr/settings#movie-naming), enable *Rename Movies*. Use this for both *Standard Movie Format* and *Movie Folder Format*:

`{Movie CleanTitle} ({Release Year})`

Result: `Arrival (2016)/Arrival (2016).mkv`.

### FileBot: movies or episodes

In [FileBot's format editor](https://www.filebot.net/naming.html), use `{n} ({y})` for a movie file: `Arrival (2016).mkv`. For an episode file, use `{n} - {s00e00} - {t}`: `Dark - S01E01 - Secrets.mkv`.

## Check one title before renaming the rest

Preview one rename. After applying it, [rescan the share](/network-shares/#find-files-and-refresh) and open the title. If the title is right but the poster is wrong, check the image's folder, filename, and format. Then check whether your profile [prefers library artwork](/artwork/#choose-the-main-source). An online image can fill in when local art is missing or unreadable.
