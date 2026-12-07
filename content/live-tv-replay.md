# Rewind and replay Live TV

Go back within a channel you're watching, or restart a program your IPTV provider makes available. These are different ways to catch up; neither creates a saved download.

## Rewind the channel you're watching

Open **Settings > Playback** and find **Local live rewind** under **Video**. It starts on for your Plozz profile.

1. Open a single channel full screen and let it play.
2. Reveal the controls, then move along the timeline to an earlier point in its available window.
3. Choose **Jump to live** to return to the current broadcast.

For supported streams, Plozz keeps up to **30 minutes** in temporary storage while you watch full screen. The window grows as you watch; available space and stream compatibility can make it shorter. Previews and Multiview do not build this local history. Changing channels or restarting playback can lose it.

Turning the setting off stops local history from being built. A stream's own rewind window can still work. **Live TV buffer** separately trades a little live delay for smoother playback; it is not the rewind-history setting.

## Replay a program

Replay needs an IPTV account or standalone playlist that advertises compatible catch-up support, plus matching guide listings. Jellyfin, Emby, Plex, and Plozz library channels do not offer this IPTV archive action. Provider retention and access limits still apply.

1. Open the guide. To find an earlier listing, hold a program and choose **Guide time**, then **Earlier**.
2. Hold the listing and choose **Replay** for an ended program or **Watch from Start** for one still running, when offered. Selecting an eligible ended listing directly also starts replay.
3. Look for **REPLAY** in the player. Use its timeline to seek when supported.

A running program's replay includes only the portion available when you started it, not an endlessly growing live stream. To watch live again, return to the guide and open the channel normally.

> [!NOTE]
> Replay is unavailable in Multiview. More retained guide days do not extend your provider's archive.

If the action is missing, check the source's catch-up support and the program's age. A listed action cannot guarantee the provider still serves the recording. After an error, return to the guide, refresh the source if needed, or tune live instead.
