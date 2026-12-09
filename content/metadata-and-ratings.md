# Metadata and ratings

Choose sources for descriptions, artwork, and ratings, or correct a mismatched title.

For regional dates and watch offers, see [Release & Availability](/media-requests/#read-release-and-availability-information).

## Choose information sources

From a non-Kids Plozz profile, open **Settings > Metadata Providers**. **Metadata Providers (TMDB, TheTVDB…)** in Artwork settings is a shortcut when available.

These choices are **shared by all profiles** on this device, unlike [artwork preferences](/artwork/).

- **Recommended**: lets Plozz choose sources for each kind of information.
- **Custom**: choose which sources to try first and which to leave out.

Choose **Custom** to reveal the list. On Apple TV, click a provider, move it up or down, then click again to finish. On iPhone/iPad, drag its handle. Higher sources have priority; move one below **Disabled** to stop using it. You can also press and hold a provider for **Disable** or **Enable**.

Switching back to Recommended keeps your custom order saved. Apple TV's **Reset to Recommended** discards it. Results depend on correct title matching and available sources.

## Use your own TMDB token

1. Find **Your Own TMDB Key** on Apple TV, or **Optional: Use your own TMDB key** on iPhone/iPad.
2. Enter a **TMDB v4 API Read Access Token** and choose **Save Key**.

To test it, choose **Verify Key**. The result distinguishes a rejected token from a connection failure; saving alone does not verify it.

The optional token stays on this device and uses your TMDB rate limit. Never share it publicly. **Replace Key** changes a saved token; **Remove Key** removes it from this device.

## Use local metadata for network shares

These filenames work on all [supported network shares](/network-shares/) scanned for movies or TV shows. They don't set folder icons in Personal Videos.

| What you want | Where to put the image |
|---|---|
| Movie poster | Beside `Night Train (2024).mkv`, use `Night Train (2024).jpg`. In a folder for just one movie, `poster.jpg` also works. |
| Movie backdrop or logo | Beside that movie, use `Night Train (2024)-fanart.jpg` or `Night Train (2024)-clearlogo.png`. |
| Show poster, backdrop or logo | In the show folder, above its seasons, use `poster.jpg`, `fanart.jpg` or `logo.png`. |
| Season poster | Use `season 1-poster.jpg` in the show folder, or `poster.jpg` inside `Season 1`. |
| Episode thumbnail | Beside `Harbor Lights S01E01.mkv`, use `Harbor Lights S01E01.jpg` or `Harbor Lights S01E01-thumb.jpg`. |

When movies share a folder, match each video's filename so the image belongs to the right movie. For descriptions, use a matching `.nfo` file beside the video, or `tvshow.nfo` in the show folder.

[Rescan the share](/network-shares/#find-files-and-refresh) after adding or renaming files. If online images still appear, check whether your [artwork preferences](/artwork/) put library images first. An online image can fill in for a missing or unreadable file.

## Understand scores and age information

Set review-score counts and Common Sense age display in [Home/detail settings](/home-and-navigation/). On iPhone/iPad, open **Settings > Screens & Navigation > Movie & show details > Rating sources & order**. Enable sources, use **Edit** to reorder them, then **Done**. Available header scores follow your order, except Jellyfin plugin scores below.

For eligible Plex movies/shows, open the Common Sense tile under **Ratings**; detailed guidance needs the viewing account's Plex Pass. This informs viewing choices, not access restrictions. [Spoiler settings](/spoiler-protection/) can hide scores until watched.

### Read Jellyfin plugin ratings

With Jellyfin's **MDBList Ratings plugin** installed and its cache populated, details can show its scores in server order. No extra Plozz key or switch is needed. Plozz reads cached results; it cannot refresh the plugin. Missing or unusable results leave ordinary ratings in place. This does not apply to Emby.

## Hide classification badges

Under **Settings > Screens & Navigation > All screens**, turn off **Show content ratings** to hide classifications across Home, details, and Apple TV Top Shelf. This profile preference defaults on; it neither hides review scores nor replaces Common Sense guidance or access restrictions.

## Wrong or missing information

Check the title, year, episode, and source. Correct server mismatches on the server. **Refresh Metadata**, when offered, asks the provider to refresh.

For shares, check [content type and scanning](/network-shares/). Metadata Providers' **Diagnostics** shows provider health and cached data.

Its **Artwork** and **Lookups** controls on Apple TV, or **Artwork limit** and **Lookups limit** on iPhone/iPad, set cache budgets, not video storage limits. Lowering a budget immediately removes excess cached data. **Clear Cache** rebuilds saved lookups and artwork as you browse; it cannot repair incorrect matches or remove downloads.
