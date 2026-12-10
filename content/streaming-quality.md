# Streaming quality

Lower quality to save data or reduce buffering. Limits apply to Plex, Jellyfin, Emby, and Silo movies/episodes on **iPhone and iPad**, not Apple TV, shares, music, or Live TV.

## Save network-specific limits

Open **Settings > Playback** and find **Streaming quality**. Set **Local network**, **Remote Wi-Fi / Ethernet**, and **Cellular** separately for this profile. Defaults are **Maximum** for local/remote connections and **720p · 2 Mbps** for cellular.

Local versus remote describes your source connection, not Wi-Fi use.

**Maximum** asks for no reduction, but compatibility can still need conversion. Lower limits allow the original only when its reported resolution and total bitrate fit; missing information can require conversion.

Open **Advanced** in this section for a conversion codec or **Force transcoding**, even at Maximum. **Prefer HEVC (H.265)** can fall back to H.264 at the same limit. Conversion needs server support, permission, and capacity.

**Custom…** takes a maximum resolution and a total bitrate in whole-number Kbps. For **Invalid custom quality**, choose a preset or correct the limit.

Compatible [external players](/external-players/#check-your-source) can receive converted streams too. Your limit still applies; incompatible handoffs return to Plozz.

## Change one video

Reveal controls. Open the ellipsis **Playback options** menu in portrait or **Playback settings** in landscape, then **Quality**. Choose a preset to apply it immediately.

For custom limits, codecs, or Force transcoding, choose **Advanced…**, then **Apply**. Neither path overwrites network defaults.

Playback reloads around your position. Conversion can alter HDR, audio, or subtitles; **Playing in SDR** identifies an SDR conversion. **Current stream** describes what's playing, not the original file. **Declared stream bitrate** is advertised, not measured speed. **Not available** means that detail is unknown.

Silo converts to H.264 with mono/stereo AAC at 480p/720p/1080p/4K limits based on height, not HEVC.

## Buffering or unavailable choices

If Maximum buffers, try a lower session limit. Open a failure's **Details** to distinguish conversion and connection problems.

**Try original quality**, when offered after a conversion refusal, retries this version without the session's quality limit or forced conversion. It can use more data; saved defaults stay unchanged. Plozz does not silently remove your limit.

For other forced-conversion failures, turn off **Force transcoding** in Advanced and retry. Shares have no Quality control.

## Adjust the video buffer

On all platforms, **Settings > Playback > Video buffer** controls how much video Plozz loads ahead, using temporary storage. Video size and free space limit it. It is shared across this device's profiles but does not sync, transfer, or affect Apple's native player. Reopen the video afterward.

A filled buffer bridges brief interruptions, not a persistently slow source. [Live TV buffer](/platform-controls/#live-tv-remote-controls-and-rewind) is separate.

Streaming limits don't shrink saved copies; [downloads](/downloads/) and [video upscaling](/video-picture/#enhance-lower-resolution-video) have separate settings. Check [supported formats](https://plozz.app/formats).
