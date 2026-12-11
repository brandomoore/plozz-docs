# IPTV and Live TV

Watch live channels or scheduled library videos.

## Add IPTV

1. Choose **IPTV** during setup or **M3U playlist or Xtream** on the empty Live TV page. Later, use **TV Sources > IPTV provider** (**More > TV Sources** on mobile) or **Settings > Live TV > Add TV Source > IPTV provider**.
2. Under **Connection type**, choose **Playlist** and enter **Playlist URL** for M3U, or **Xtream** for your server, username, and password.
3. Enter an XMLTV address in **EPG URL (optional)**, or use supplied listings. **Advanced options** adds guide URLs, authentication, backup addresses, and request headers. Guide headers apply to the first guide URL's server; leave them unset if that guide uses playlist credentials.
4. Choose **Connect**, then **Live TV**. Listings can arrive later; [check guide progress](/live-tv-channels/#wait-for-an-iptv-guide).

On iPhone/iPad, **Choose playlist file** imports M3U from Files; reimport to update it. **Use URL instead** returns to a web address. Imported files [stay local](/profiles-and-sync/#sync-live-tv-deliberately).

Use authorized sources and prefer HTTPS. Plozz supplies no channels or subscriptions. Import needs a direct M3U link, not a web page.

## Find on-demand titles

Enable any provider-supplied **Movies** or **TV Shows** libraries under the account in **Settings > Sources**, then [browse normally](/library/).

## Manage a connected account

Open **Settings > Sources** and select the connection. In **Live TV**, **Show in guide** controls channels independently of library browsing.

With it on, open **Manage channels**, search with **Find a channel**, and check stations to show. **Refresh channels** reloads the lineup; **Refresh guide** reloads listings when offered.

For media servers, wait for the TV-support check before enabling Show in guide.

## Add backup IPTV addresses

Add backup addresses for connection problems with URL-based IPTV accounts, not imported files or standalone playlists.

1. On the account's source page, enable **Show in guide**, then open **Alternate server addresses**.
2. Enter **Server address**, including `https://`, then choose **Add**. Use **Edit > Remove selected** to remove backups and confirm **Remove**.

> [!IMPORTANT]
> Only add trusted addresses: they receive your credentials. Plozz prefers responsive addresses and tries alternatives after connection failures, not rejected logins or provider limits.

## Try another Xtream live format

Open **Settings > Sources** and select your Xtream account. **Live stream format** defaults to **MPEG-TS**; if channels fail, try **HLS** and reopen the channel.

Provider support can override this. Direct links and on-demand videos are unchanged. The preference stays with this profile on this device.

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

On mobile, choose **Watch** to leave editing. [Arrange pictures, choose sound, and save layouts](/live-tv-channels/#arrange-and-save-a-multiview).

## Organize channels and listings

Hold a channel to favorite or hide it; [channel organization](/live-tv-channels/) covers filters and listings. Use **Refresh sources** after changes or **Retry** after errors.

On mobile, **Stop without Wi-Fi or Ethernet** in **Settings > Live TV** stops playback after detected network changes; brief cellular use remains possible. Low Data Mode pauses Live TV even on Wi-Fi; use an unrestricted connection.

## Add movies and shows to a playlist connection

In **TV Sources**, select a standalone playlist, then **Connect as IPTV account** when offered for authentication or on-demand titles. The old source stays saved; disable it to avoid duplicates. The new account does not use [Kids playlist approvals](/parental-controls/#choose-suitable-media-sources).

## Check unavailable channel links

Under a standalone playlist in **TV Sources**, use **Check channel availability**; [restore scan-hidden channels](/live-tv-channels/#check-unavailable-links) if needed.

## Stop unexpected channel previews

Choose at Apple TV's **Enable live previews?** prompt, or under **Live previews** in **Settings > Live TV > Guide preferences**:

- **Behind the guide** plays the focused channel across the background.
- **Top right** plays it in a corner above the listings.
- **No preview** stops browsing video; Back also chooses this at the prompt.

Samples do not stream channels. **Keep watching while browsing** holds the watched channel instead of following focus; it requires previews.

**Preview after watching** keeps video when you return to the guide. It requires enabled Apple TV previews; iPhone/iPad offers it independently, without a style picker.

These profile choices stay on this device, separate from [Home trailers](/home-and-navigation/#choose-the-hero).

## Make channels from your libraries

Open **TV Sources > Plozz channels** to [schedule accessible Plex, Jellyfin, Emby, or Silo videos](/library-channels/), not IPTV or network shares.

See [rewind and buffering](/platform-controls/#live-tv-remote-controls-and-rewind), [audio controls](/audio/), or [Troubleshooting](/troubleshooting/).
