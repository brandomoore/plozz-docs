# Profiles and sync

Bring profiles, preferences, and supported sign-ins to another device.

## Use the right profile

Manage [profiles](/profiles-and-locks/) in **Settings > Profiles**.

## Sync settings

1. Use the same iCloud account. Choose **Enable iCloud Sync** during setup, or open **Settings > iCloud Sync** later: turn on **Sync With iCloud** on Apple TV, or **iCloud Sync** on iPhone/iPad. **Not now** leaves cloud data untouched.
2. Choose **Sync Now**, then complete setup for servers marked **Needs sign-in**.

iCloud Sync carries profiles, preferences, server details, watchlist state, supported Live TV configuration, and tracker sign-ins—not videos. Sign-ins are encrypted; server access is still required.

Compatible Silo servers can approve this device automatically for PIN-free profiles. Otherwise, sign in for approval; saved PIN authorization is not copied.

[Source choices](/servers/#rename-or-remove-a-source), [library arrangements](/customize-libraries/), [Watchlist sorting](/watchlist/#filter-and-sort-the-page), and [Search suggestions](/discover/#open-discover) sync too. Open Plozz to receive changes. Turning sync off keeps cloud data.

## Decide which sign-ins to save

If **Save Sign-ins to iCloud?** appears, review its servers and users:

- **Keep on This Device** declines that upload; profiles and settings still sync.
- **Save to iCloud** lets your other devices restore these sign-ins.

New sign-ins can sync after Plozz verifies the iCloud account. Changing iCloud accounts does not upload existing sign-ins. To share one there, or reconsider, [sign in again](/servers/#restore-a-saved-sign-in) with sync on.

## Restore an existing setup

**Restoring setup from iCloud…** shows progress during setup.

For **Couldn't restore your setup**, check internet and iCloud sign-in, then **Retry**. **Set up manually** pauses stalled restoration; sync stays on and cloud data stays intact.

## Keep device-specific choices local

**Display Size**, navigation style, shortcut order and names, and Apple TV's **Prevent Accidental Exit** neither sync nor transfer. Home-row names do, including Watchlist's shortcut name.

Downloads, [Offline Mode](/downloads/#browse-only-your-downloads), automatic sign-in, [video](/streaming-quality/#adjust-the-video-buffer)/[Live TV buffers](/platform-controls/#live-tv-remote-controls-and-rewind), [Top Shelf](/platform-controls/#launch-from-apple-tv-top-shelf), [external-player choice](/external-players/), and [diagnostics consent](/feedback-and-bugs/#choose-diagnostics-sharing) stay local too.

[Prefer lossless audio](/audio/#choose-output-compatibility) is shared locally to match this device's equipment.

## Sync Live TV deliberately

Source addresses, channel settings, guide mappings, and library schedules can sync per profile. Playlist/guide addresses and supported imported playlists use encrypted storage.

With iCloud Sync on, **Sync on This Device** offers **Sync Auto-Generated Plozz Channels**, initially on. It controls library-channel definitions and schedules, including custom channels, for all profiles here. Turning it off keeps cloud copies and other Live TV settings syncing. When re-enabled, let sync finish before comparing lineups.

IPTV account sign-in's **Playlist file** stays on this device. Use a URL or import the M3U elsewhere.

Grant Kids-profile [playlist approvals](/live-tv/#approve-playlist-sources-for-kids) on each device; these do not cover IPTV accounts. For **Set up IPTV source**, enter its address or update the older sending app.

## Set up another device

Use the same network on both devices and allow Local Network access.

1. On the device receiving your setup, choose **Set up from another device** on Apple TV or **Set Up from Another Device** on iPhone/iPad. After mobile setup, find **Set Up From Another Device** under **This Device** in **Settings > iCloud Sync**.
2. On the configured device, open **Settings > iCloud Sync**. On Apple TV, also choose **Set Up Another Device**.
3. Select the receiving device. If it is missing, enter its **Code** under **Enter a code**, then **Set Up** on Apple TV. Mobile offers **Enter Code** or **Scan QR Code**; scanning needs Camera permission.

Approve only matching verification codes. QR and same-iCloud pairing can verify without comparison.

If **Open Settings** appears on iPhone/iPad, allow Local Network access, then return. When sending, choose **Try Again** to resend; returning never resends sign-ins. If the receiver shows a new code, start again with it.

Check **Needs sign-in** afterward. Silo needs separate approval. Seerr sessions stay local; supported API-key connections transfer without replacing existing ones. Older apps may need manual setup.

## Keep watch history separate

Progress belongs to the server user, not the Plozz profile name.

In **Settings > Trackers**, find **Sync across servers**. On Apple TV, it is under **Watch status** and needs multiple servers. Initially on, it copies progress, watched/unwatched changes, and Continue Watching removals to accessible matches. Turn it off before changes you want kept on one server.

Offline devices and unreachable sources delay updates. Turn **Offline Mode** off on mobile and reconnect with the original profile and server user to retry. A changed card isn't confirmation from every server.

[Share history](/network-shares/#keep-your-place) and Plex's fallback progress for extras stay local. Connecting a tracker starts playback reporting; [importing history to shares](/trackers/#bring-tracker-history-to-network-shares) is optional, separate from iCloud.

## Understand sync data sizes

Under **Settings > iCloud Sync > Troubleshooting**, choose **Refresh Breakdown** to update **Sync Data on This Device**.

Sizes aren't iCloud storage usage; counts omit deletions. Downloads, guides, iCloud Keychain logins, and separate Trakt sign-ins are excluded.

## Recover sync without erasing your setup

Check the iCloud account and **Needs sign-in**, then try **Sync Now**. Wait out temporary outages rather than reset; a preparation error does not mean data was removed.

Under **Settings > iCloud Sync > Troubleshooting**, **Reload From iCloud** retries shared settings. **Reset Sync** replaces iCloud data with this device's copy; choose the setup you intend to keep.

> [!WARNING]
> **Erase Sync Data** removes synced profiles, settings, servers, watchlist, Live TV sources, and tracker sign-ins from iCloud and the listed local setup, leaving sync off. Turn sync off elsewhere first to prevent re-upload. It also erases Plozz's iCloud Keychain logins on iPhone/iPad; Apple TV requires an iPhone/iPad for that step. Read the confirmation before erasing.
