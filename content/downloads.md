# Watch offline

Save videos on iPhone/iPad for offline viewing. Apple TV has no offline downloads.

## Save a video

1. Open a movie or episode's details. To change copies, use [**More actions**](/combined-libraries/#choose-among-copies) if offered; then choose **Download**.
2. Review the selected files and **Quality** when prompted, then choose **Download**.
3. Open **Downloads**, wait for **Downloaded**, then play. A full progress bar isn't confirmation.

For shows, open the arrow-down **Downloads** button on their details, then choose **Download All**, a season, or an episode. **Season Requests** asks Seerr for missing media instead. Only available videos download, not [streaming-service links](/network-shares/#open-links-to-streaming-services).

While online, Plozz prefers a usable matching download even if you select another server/version. In Offline Mode, an explicitly selected version needs its own saved copy.

> [!TIP]
> Before travelling, test the completed copy offline, including audio and subtitles.

## Browse only your downloads

Use **Offline Mode** to browse saved videos without connecting to sources.

1. Finish downloading while online, then use the profile picker's ellipsis **More > Offline Mode** menu to turn it on.
2. Choose the profile that owns the downloads and complete any Profile Lock or Plex PIN prompt.
3. Browse **Home**, your libraries, **Search**, or **Watchlist**, or play directly from **Downloads**.

Only usable, completed copies for the authorized profile and server user appear. Online descriptions may be unavailable. Search has no discovery suggestions; **Live TV** cannot connect.

> [!IMPORTANT]
> Sign in to the intended Plex Home user online on this device before travelling. If Plozz asks you to sign in online once, turn Offline Mode off, reconnect, and sign in. A changed profile or server identity can require this again.

Offline Mode is device-wide and not synced. It pauses downloads, iCloud updates, and online tracking. To reconnect and [retry saved progress updates](/profiles-and-sync/#keep-watch-history-separate), turn the switch off, or tap the Offline Mode notice and confirm **Turn Off**.

**No Network Connection** reports lost connectivity; it does not turn Offline Mode on. Dismissing either notice hides the message, not the condition.

## Choose episodes and versions

Select episodes with their circles; open a row to change versions.

One recommended version starts selected per episode; selecting more uses more storage. Movies allow one version. On a saved episode's details, hold the download button for **Choose Versions** to add another copy.

Check **Selected** and **Available** space. Original shows **Size** when all file sizes are known; smaller qualities need support from every item.

If preparation fails, check the connection and choose **Try Again**. **Cancel** starts no download.

## Choose quality and networks

Open **Downloads > Download Settings** for this profile. Outside Kids profiles, **Settings > Downloads** offers the same settings, starting with **Offline Mode**.

Under **Network**, set **Use Cellular** and **Pause in Low Data Mode**. Cellular connections and personal hotspots are blocked by default; Low Data Mode pauses downloads.

Under **Speed**, **Limit** caps downloads, not playback. Converted Jellyfin and some Emby copies need Original or **Unlimited**. With a cap, **In Background** defaults to pausing; **Continue at Full Speed** temporarily removes the cap.

Under **Quality**, choose **Default**, independently of streaming quality. **Original** keeps the file intact; smaller copies need provider support and preparation. Shares support Original only.

Leave **Ask Each Time** on to review downloads. Turning it off skips confirmation only for one item with one version; batches and multiple-version choices still ask.

New reduced Plex, Emby, and Silo copies retain all reported audio tracks; conversion can change their format. Emby needs extra temporary space. Jellyfin reduced copies may keep only one: choose Original for all embedded tracks. Existing downloads/retries keep their earlier track choices. Plex reduced copies keep at most one embedded text subtitle. Silo needs server download permission.

Supported separate text subtitle files are saved with the video.

Under **Notifications**, choose completion/failure notices and allow system notifications. Tap a completion notice to open its title or batch without autoplaying; unlock its profile if asked.

## Keep downloads moving

Network shares and some other downloads usually need Plozz open. Switching profiles pauses transfers; return to resume.

On iOS/iPadOS 26 or later, a Live Activity can help background transfers. **Finishing** is not completion. The system may pause work; cancelling the activity pauses its downloads and keeps partial files. Resume in Plozz.

## Update offline subtitles

After a subtitle-saving warning, the video can still be complete.

Reconnect with **Offline Mode** off. In **Downloads**, open the movie/episode's menu and choose **Retry Subtitles** or **Update Subtitles**. Keep Plozz open in the profile that saved the video; download network and speed limits apply.

Updates fetch captions from the video's source, without downloading video again. They do not include [direct OpenSubtitles downloads](/find-subtitles/).

Check **Subtitles** offline afterward; unsupported or oversized files may be unavailable.

## Pause, resume, or remove

Use a movie/episode's menu for **Pause** or **Resume**. **Remove** deletes a movie immediately; **Remove Download** does the same for an episode. On Downloads, a show's menu offers **Pause Show**/**Resume Show**, or **Remove** to delete its saved episodes after confirmation. **Pause All**/**Resume All** controls the queue.

To remove selected episodes, open the downloaded show, choose **Edit**, then select episodes or **Select All**. Choose **Remove** and confirm. **Done** clears selection without deleting anything. Season headers also offer pause/resume and removal. Server originals stay untouched; check **Storage** before large batches.

> [!WARNING]
> In Download Settings, **Cancel Active Downloads** deletes unfinished copies but keeps completed downloads. **Delete All Downloads** removes this profile's saved movies and episodes. Pause instead to resume later.
