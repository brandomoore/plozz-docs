# Troubleshooting

Before resetting, try these checks.

## Cannot connect or sign in

Check the [address](/servers/#add-local-or-remote-addresses) and Local Network permission.

On iPhone/iPad, failed Plex libraries can offer **Open Settings**. Allow Local Network access, then return to retry. A Wi-Fi reminder can also mean the server is unreachable. Nearby setup offers this button; when sending, choose **Try Again** to resend.

- If Jellyfin Quick Connect is unavailable, use username/password.
- For Silo, complete browser approval. If **Unlock profile** appears, enter that Silo user's PIN; it is separate from your Plozz Profile Lock.
- If a Plex Home check fails, choose **Try Again** or **Sign In Again** when offered. Relink the original Plex account and retry the Home user; its PIN stays unchanged.

Restore logins with [Sign In Again](/servers/#restore-a-saved-sign-in), not removal. After [sync](/profiles-and-sync/), finish **Needs sign-in** servers in **Settings > iCloud Sync**.

## Channels or listings are missing

For [failed or paused IPTV guides](/live-tv-channels/#wait-for-an-iptv-guide), select [Live TV](/live-tv/)'s **TV Sources**, the source, then **Refresh guide**.

Open **Manage channels > Hidden channels** on Apple TV, or **More > Filters > Manage IPTV channels > Hidden channels** on mobile. Missing listings need not prevent playback; **Guide only** cannot play channels.

For **Live TV storage unavailable**, choose **Retry**. This is storage failure, not a rejected IPTV password.

## A library, title, or picture is wrong

Check your profile, server user, library checkmarks in **Settings > Sources**, and filters. Hidden shortcuts do not disable libraries. For shares, check access and [scanning](/network-shares/). Use **Details**/**Try Again** for incomplete [library results](/library/#browse-a-library), or **Details**/**Retry** for [Home rows](/home-and-navigation/#choose-home-rows).

For wrong matches or scores, check [Metadata and ratings](/metadata-and-ratings/). Disable [Circadian Mode](/circadian-mode/) before adjusting HDR for a warm/dark picture.

## Playback or downloads fail

Compare another title. On iPhone/iPad, lower [streaming quality](/streaming-quality/), or check server conversion permission/capacity if **Maximum** alone works.

Select **No streams found** in details to recheck, or try another copy.

Check [audio](/audio/) or [subtitles](/subtitles/) for sound/caption problems.

Before deleting copies, check [Offline Mode](/downloads/#browse-only-your-downloads), completion, storage, and network policy. Turn the mode off to reconnect.

## Sync or tracker settings keep changing

Check your profile/account. [Retry the connection](/trackers/#recover-a-connection) before reconnecting a tracker. For [sync errors](/profiles-and-sync/#recover-sync-without-erasing-your-setup), check iCloud status; don't reset during outages.

## Report a problem

When offered, open **Details**. Mobile's **Share details** removes private identifiers; Apple TV displays details onscreen.

Open **Settings > Help & Diagnostics**. Under **Report a Problem**, follow the link or scan its Apple TV code. See [reporting guidance](/feedback-and-bugs/).

Use [Playback Info](/platform-controls/#read-playback-information) for stream/buffer measurements.

In mobile **Recent Activity**, choose **Refresh**, then filter or search. **Copy** saves a summary without message text. Review messages or screenshots for private details before sharing.

Error details need no [sharing consent](/feedback-and-bugs/#choose-diagnostics-sharing); developer submissions do. Remove secrets and playlist URLs before posting.
