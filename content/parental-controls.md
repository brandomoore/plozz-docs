# Parental controls

Plozz plays media from sources you connect. For children, combine a **Kids Profile** and **Parental PIN** with suitable content restrictions on those sources.

## Set up a Kids profile

1. From a non-Kids profile, open **Settings > Profiles > Add Profile** and complete setup with a restricted **server user** and suitable libraries. For [Seerr requests](/media-requests/), connect a restricted, non-administrator account during setup. Plozz does not create server accounts or change permissions.
2. Open **Settings > Parental PIN > Create a Parental PIN** to create the household PIN. Keep it separate from PINs a child knows.
3. Open **Settings > Profiles**. Select the profile on Apple TV; on iPhone/iPad, choose **Edit Profiles**, then the profile. Enable **Kids Profile**. Later, inspect its libraries in **Settings > Sources**, entering the household PIN if asked.

## What the controls do

Kids profiles disable external Discovery recommendations. With a Parental PIN, changes to restricted settings and switching to a non-Kids profile require authorization. Switching between Kids profiles does not require the household PIN; a destination's **Profile Lock** still applies.

Without a Parental PIN, restricted settings and profile switching stay available, and Seerr's administrator-request block is not enforced. Removing it leaves Kids profiles enabled.

A [Profile Lock](/profiles-and-locks/#lock-a-profile) protects entry into one profile. It is not a substitute for the household Parental PIN or server permissions.

## Choose suitable media sources

> [!IMPORTANT]
> Kids profiles do not add an app-wide maturity filter. Library content follows the connected server user's restrictions, not an automatic inspection of every video.

Set age/content restrictions on the media server itself. Hiding a library or Home row is not access control: account-wide Continue Watching and Next Up can still contain titles from hidden libraries.

For [network shares](/network-shares/), choose folders containing only suitable media; there is no media-server user enforcing maturity restrictions.

Standalone playlist sources stay unavailable in Kids profiles until you create a Parental PIN and [approve each source](/live-tv/#approve-playlist-sources-for-kids). Approval allows the whole source, not age-filtered programs, and stays on that device.

Accounts added through **IPTV provider** do not use that approval. Connect suitable accounts during setup; review their channels and on-demand titles in **Settings > Sources**. **Show in guide** and library checkmarks control visibility, not age filtering. Converting a standalone playlist does not carry over approval protection.

## Check each device

Switch into the Kids profile and check its libraries, Continue Watching, Live TV, and access to restricted settings before handing over the device. Review [automatic sign-in](/profiles-and-locks/#choose-who-is-watching) so a previously authorized adult profile does not reopen unexpectedly.

Recheck restrictions after changing a server user, source, or profile. For lock changes and recovery limits, see [Profiles, kids, and locks](/profiles-and-locks/).
