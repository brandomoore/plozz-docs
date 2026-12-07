# IPTV and Live TV

Watch live channels or scheduled library videos.

## Add IPTV

1. Choose **IPTV** during setup, or **M3U playlist or Xtream** on the empty Live TV page. Later, open **TV Sources** on Apple TV or **More > TV Sources** on iPhone/iPad, then **IPTV provider**. **Settings > Live TV > Add TV Source > IPTV provider** also opens setup.
2. Under **Connection type**, choose **Playlist** and enter **Playlist URL** for M3U, or **Xtream** for your server, username, and password.
3. Enter an XMLTV address in **EPG URL (optional)**, or use automatically supplied listings. **Advanced options** adds guide URLs, authentication, backup addresses, and playlist/stream and guide headers. Guide headers apply to the first guide URL's server; empty fields use playlist credentials.
4. Choose **Connect**, then **Live TV**. Channels may appear before listings; [check guide progress](/live-tv-channels/#wait-for-an-iptv-guide).

On iPhone/iPad, **Choose playlist file** imports M3U from Files; reimport to update it. **Use URL instead** returns to a web address. Imported files [stay local](/profiles-and-sync/#sync-live-tv-deliberately).

Use authorized sources and prefer HTTPS. Plozz supplies no channels or subscriptions. If import fails, check for a direct M3U link, not a web page.

## Find on-demand titles

Enable any provider-supplied **Movies** or **TV Shows** libraries under the account in **Settings > Sources**, then [browse normally](/library/).

## Manage a connected account

Open **Settings > Sources** and select the IPTV or media-server connection. In **Live TV**, **Show in guide** controls its channel lineup, independently of library browsing.

With it on, open **Manage channels**, use **Find a channel**, and check stations to show. **Refresh channels** reloads the lineup; **Refresh guide**, when offered, reloads listings. **TV Sources** has these controls too.

For media servers, Plozz checks TV support first; enable Show in guide afterward.

## Add backup IPTV addresses

For unreliable URL-based IPTV, try your provider's backup addresses. Imported files and standalone playlists do not offer this.

1. On the account's source page, enable **Show in guide**, then open **Alternate server addresses**.
2. Enter **Server address**, including `https://`, then choose **Add**. Use **Edit > Remove selected** to remove backups and confirm **Remove**.

> [!IMPORTANT]
> Only add trusted addresses: they receive your credentials. Plozz prefers responsive addresses and tries alternatives after connection failures, not rejected logins or provider limits.

## Try another Xtream live format

Open **Settings > Sources** and select your Xtream account. **Live stream format** defaults to **MPEG-TS**; if channels fail, try **HLS** and reopen the channel.

Provider support can override this. Direct links and on-demand videos are unchanged. This profile's account preference stays on this device.

## Use a connected server

Choose **Jellyfin, Emby, Plex** on the empty Live TV page, or **TV Sources > Media server** later. Select a connected server enabled for this profile, then **Add channels**. **Add guide only**, when offered, supplies listings without playback.

Server permissions and subscriptions apply. Silo has no native Live TV.

## Search the guide

Open **Search**. Apple TV offers **Channels** or **Programs**; mobile combines categories, channels, and programs. Results cover retained current/upcoming listings. **Watch channel** tunes live, not the program's beginning.

[Replay supported IPTV programs](/live-tv-replay/#replay-a-program) from the guide. Audio-only stations show artwork or a radio symbol.

## Approve playlist sources for Kids

Approvals protect standalone playlists, not **IPTV provider** accounts; [choose suitable accounts](/parental-controls/#choose-suitable-media-sources).

Set a [Parental PIN](/parental-controls/), switch to the Kids profile, and open **TV Sources**. Enter the PIN when prompted; choose **Unlock TV sources** first if offered. Select an enabled standalone playlist, choose **Approve this source**, and enter the PIN again.

Approval allows every channel, not age-filtered programs, on this device. **Revoke source approval** undoes it. Source or profile-identity changes can require reapproval.

## Watch several channels

While watching, open **Multiview**, then **Add channel** on Apple TV or **Add** on mobile. Show up to **four pictures**, subject to provider stream/tuner limits.

On Apple TV, controls fade after inactivity; on mobile, choose **Watch** to leave editing. [Arrange pictures, choose sound, and save layouts](/live-tv-channels/#arrange-and-save-a-multiview).

## Organize channels and listings

Hold a channel to favorite or hide it. [Organize channels and fix listings](/live-tv-channels/) explains filters and guide tools. Use **Refresh sources** after changes; **Retry** handles errors.

On mobile, **Stop without Wi-Fi or Ethernet** in **Settings > Live TV** stops playback after detected network changes; brief cellular use remains possible. Low Data Mode pauses Live TV even on Wi-Fi; use an unrestricted connection.

## Add movies and shows to a playlist connection

In **TV Sources**, select a standalone playlist, then **Connect as IPTV account** when offered for authentication or on-demand titles. The old source stays saved; disable it to avoid duplicates. The new account does not use [Kids playlist approvals](/parental-controls/#choose-suitable-media-sources).

## Check unavailable channel links

Under a standalone playlist in **TV Sources**, use **Check channel availability**; [restore scan-hidden channels](/live-tv-channels/#check-unavailable-links) if needed.

## Stop unexpected channel previews

Apple TV's first-use prompt offers **Turn on previews** or **Keep previews off**.

On Apple TV, **Settings > Live TV > Guide preferences > Auto preview** plays the focused channel as you browse. **Keep watching while browsing** keeps the watched channel instead of changing previews; it requires Auto preview.

On both platforms, **Preview after watching** keeps a channel behind the guide after leaving full screen. These controls are separate from [Home trailers](/home-and-navigation/#choose-the-hero).

## Make channels from your libraries

Open **TV Sources > Plozz channels** to schedule accessible Plex, Jellyfin, Emby, or Silo videos, not IPTV or network shares.

[Create library channels](/library-channels/) explains lineups, rules, previews, and watch history.

See [rewind and buffering](/platform-controls/#live-tv-remote-controls-and-rewind), [audio controls](/audio/), or [Troubleshooting](/troubleshooting/).
