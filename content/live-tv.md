# IPTV and Live TV

Watch IPTV, server TV, or scheduled channels from your library. Live TV is experimental.

## Add IPTV

1. Choose **IPTV** during setup. Later, open Live TV's **TV Sources** on Apple TV or **More > TV Sources** on iPhone/iPad, then **IPTV provider**. **Settings > Live TV > Add TV Source > IPTV provider** also opens setup.
2. Under **Connection type**, choose **Playlist** and enter **Playlist URL** for M3U, or **Xtream** for your server, username, and password.
3. Enter your provider's XMLTV address in **EPG URL (optional)**. Playlist-declared guides or Xtream listings can load automatically. **Advanced options** adds guide URLs, playlist authentication, and separate playlist/stream and guide headers. Guide headers apply only to the first guide URL's server; leave them empty to use playlist credentials.
4. Choose **Connect**, then **Live TV**. Channels may appear before listings; [check guide progress](/live-tv-channels/#wait-for-an-iptv-guide).

On iPhone/iPad, **Choose playlist file** imports M3U from Files; reimport to update it. **Use URL instead** returns to a web address. [Live TV source sync](/profiles-and-sync/#sync-live-tv-deliberately) differs.

Plozz supplies no channels or subscriptions. If import fails, use a direct M3U link, not a web page. Prefer HTTPS.

## Find on-demand titles

Providers may supply **Movies** and **TV Shows** libraries. Open **Settings > Sources**, select the account, and check its libraries, then [browse normally](/library/). Channel access does not guarantee an on-demand catalogue.

## Manage a connected account

Open **Settings > Sources** and select the IPTV or media-server connection. In **Live TV**, **Show in guide** controls its channel lineup, independently of library browsing.

With it on, **Manage channels** lets you search with **Find a channel** and check stations to show them. **Refresh channels** reloads the lineup; **Refresh guide**, when offered, reloads listings. **TV Sources** opens these same controls.

For supported media servers, Plozz checks for TV service first. Enable Show in guide when offered; checking alone adds nothing.

## Try another Xtream live format

In the same source page, **Live stream format** offers **HLS** (the default) or **MPEG-TS**. Try the other format if channels fail to start. It applies the next time a channel opens, not to the current picture or on-demand videos.

Provider-supported formats can override this choice; direct links keep their supplied format. The preference stays on this device for this profile's account.

## Use a connected server

In **TV Sources > Media server**, select a connected Jellyfin, Emby, or Plex server enabled for this Plozz profile. Choose **Add channels** when offered. **Add guide only** supplies listings without playback for that connection.

Server permissions and subscription requirements apply. Silo has no native Live TV.

## Search the guide

Open Live TV's **Search**. On Apple TV, choose **Channels** or **Programs**; iPhone/iPad combines matching categories, channels, and programs. Program results cover current and upcoming retained listings, not an archive. **Watch channel** tunes live, not from the program's beginning.

## Approve playlist sources for Kids

Approvals protect standalone playlists, not accounts connected through **IPTV provider**. For accounts, [choose suitable sources for the Kids profile](/parental-controls/#choose-suitable-media-sources).

Set a [Parental PIN](/parental-controls/), switch to the Kids profile, and open **TV Sources**. Enter the PIN when prompted; choose **Unlock TV sources** first if offered. Select an enabled standalone playlist, choose **Approve this source**, and enter the PIN again.

Approval allows every channel in that source, not age-filtered programs. It stays on this device; choose **Revoke source approval** to undo it. Source or profile-identity changes can require approval again.

## Watch several channels

While watching, open **Multiview**. Choose **Add channel** on Apple TV or **Add** on iPhone/iPad. You can show **four pictures**, subject to provider stream/tuner limits.

On Apple TV, controls fade after inactivity; on mobile, choose **Watch** to leave editing. [Arrange pictures, choose sound, and save layouts](/live-tv-channels/#arrange-and-save-a-multiview).

## Organize channels and listings

Hold a channel to favorite or hide it. [Organize channels and fix listings](/live-tv-channels/) covers categories, visibility, and guide tools. After changes, use **Refresh sources**; for errors, choose **Retry**.

On mobile, **Stop without Wi-Fi or Ethernet** in **Settings > Live TV** stops playback after detected network changes; brief cellular use remains possible. Low Data Mode pauses Live TV even on Wi-Fi; use an unrestricted connection.

## Add movies and shows to a playlist connection

Open **TV Sources**, select a standalone playlist, then **Connect as IPTV account** when offered for authentication or on-demand titles. The old source and its channel choices stay saved; disable it to avoid duplicates. The new account does not use [Kids playlist approvals](/parental-controls/#choose-suitable-media-sources).

## Check unavailable channel links

Under a standalone playlist in **TV Sources**, use **Check channel availability**; [restore scan-hidden channels](/live-tv-channels/#check-unavailable-links) if needed.

## Stop unexpected channel previews

On Apple TV, the first-use prompt offers **Turn on previews** or **Keep previews off**.

On Apple TV, **Settings > Live TV > Guide preferences > Auto preview** plays the focused channel as you browse. **Keep watching while browsing** keeps the watched channel instead of changing previews; it requires Auto preview.

On both platforms, **Preview after watching** keeps a channel behind the guide after leaving full screen. These controls are separate from [Home trailers](/home-and-navigation/#choose-the-hero).

## Make channels from your libraries

Open **TV Sources > Plozz channels** to build a scheduled lineup from accessible Plex, Jellyfin, Emby, or Silo libraries. This does not use IPTV or network shares.

[Create channels from your library](/library-channels/) explains automatic lineups, custom ordering and rules, previewing schedules, and optional watch-history updates.

For channel controls, see [rewind and buffering](/platform-controls/#live-tv-remote-controls-and-rewind), [audio and **Volume Boost**](/audio/#make-a-quiet-video-louder), or [Troubleshooting](/troubleshooting/).
