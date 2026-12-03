# Connect a server

Connect an account to browse libraries and save your progress.

## Add a connection

Include any custom port/path when entering a server address.

1. From a non-Kids profile, open **Settings > Sources > Add Source**, or choose a provider during setup.
2. Choose your provider and complete its sign-in:
   - **Jellyfin**: choose a server or enter its address. Approve Quick Connect elsewhere, or choose **Sign in with username & password** on Apple TV or **Use Password** on mobile.
   - **Plex**: follow the linking instructions, then select the servers to add. On iPhone/iPad, check the intended owned and shared servers, then choose **Continue**.
   - **Emby**: choose a server or enter its address, then sign in with its username/password; alternatively, [use Emby Connect](#use-emby-connect).
   - **Silo**: choose a server or enter its address. Follow its browser instructions, compare codes before approving, then choose a Silo profile and enter its PIN if required.
3. Choose libraries for your Plozz profile. Later, open **Settings > Sources**, select the connection, and check the libraries you want to browse.

> [!NOTE]
> Manual Jellyfin/Emby entries try HTTPS first, then eligible HTTP alternatives before sign-in. Explicit HTTPS addresses and certificate-trust failures never fall back to HTTP.

With iCloud Sync on, supported sign-ins can restore on other devices. [Review which sign-ins to save](/profiles-and-sync/#decide-which-sign-ins-to-save) if Plozz asks permission.

## Keep identities separate

Plex Home users and Silo profiles determine access and history. A Plozz profile controls app preferences, not server-user creation.

Each profile's Sources page lists its own connections. Adding another source does not automatically give it to every profile. Saved credentials can be shared on this device; renewing one can affect profiles using that same sign-in.

See [server-user selection](/profiles-and-locks/#choose-a-server-user), [device setup](/profiles-and-sync/), or [network folders](/network-shares/).

## Use Emby Connect

Use your Emby Connect account to find a linked server without typing its address.

1. Choose **Emby**, then **Sign in with Emby Connect**.
2. On Apple TV, scan the QR code or enter the displayed code at `emby.media/pin`. On iPhone/iPad, choose **Open Emby Connect**, or enter the code on another device.
3. Approve with the intended Emby Connect account, then choose a linked server.
4. Choose libraries for your Plozz profile.

Access and history use the linked server user. The server needs a reachable local or HTTPS remote address. For an expired code or failed connection, choose **Try Again**. If no servers appear, check the account's linked servers.

## Connect Navidrome or Subsonic

This music-only connection is offered in TestFlight and development builds on Apple TV, iPhone, and iPad, not App Store builds.

1. Open **Settings > Sources > Add Source > Navidrome (Subsonic)**, or select it during setup.
2. Enter **Server address**, including any port or subfolder, and **Username**. Prefer HTTPS; HTTP does not protect your connection.
3. Under **Sign in with**, choose **Password** or **API Key**, then enter the matching secret. API keys require server support; the username is still required.
4. Choose **Sign In**, then open [Music](/music/).

This connection supplies music, not movie or TV libraries. Favorites and listening history belong to the server account. If sign-in fails, check the address and authentication method before retrying.

## Restore a saved sign-in

For Jellyfin, Plex, Emby, Silo, or Navidrome/Subsonic, open **Settings > Sources**, select the connection, and choose **Sign In Again**.

Use the original account, server, and server profile. Failed or cancelled sign-in leaves your saved connection unchanged.

An Emby Connect connection can renew without another code. If asked to approve again, use the same linked account and server user.

## Restore an older IPTV connection

If an older IPTV connection is missing, open **Settings > Sources**. When **Restore playlists** appears, find the connection and choose **Restore**. Only eligible saved connections appear here. This restores its place in this profile, rather than signing in to a new provider.

## Add local or remote addresses

Select the connection in **Settings > Sources**. Under **Connection addresses**, choose **Add or manage addresses**. Enter another address, then **Verify and add address**.

Only add trusted addresses: they use your sign-in. HTTP is unencrypted. Silo requires approval at the new address using the same account and profile.

Addresses belong to this sign-in on this device. Plozz prefers a reachable local address and tries saved alternatives after connection failures. Plex also discovers its own addresses. Navidrome/Subsonic does not offer this address-management flow.

## Rename or remove a source

Select it in **Settings > Sources**, then **Rename source**. Enter **Source name** and choose **Save**. This changes its name for this profile, not the server's name or files; it can follow your profile through iCloud Sync.

To stop using the connection, choose **Remove source** and confirm.

> [!WARNING]
> This removes the source and its channels from this Plozz profile, not shared sign-ins or server files. Other profiles keep their access. To restore it, use **Add Source**.

Unchecking a library only hides its browsing content; account-wide history can still appear.

If Plozz reports it couldn't update the source, reopen **Sources** and try again.

## Confirm access before changing settings

Play from an enabled library to confirm access.

If discovery fails, enter the address manually.

For Tailscale, connect it on this device and enter the server's Tailscale IP or MagicDNS address; LAN discovery cannot find it.

For missing content, check enabled libraries and user permissions. See [Troubleshooting](/troubleshooting/) for sign-in errors. Ask the owner about server setup; see [Jellyfin networking](https://jellyfin.org/docs/general/post-install/networking/).
