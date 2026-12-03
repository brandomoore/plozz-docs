# Apple TV users and automatic sign-in

Each Apple TV user can open their last-used Plozz profile automatically. Names need not match.

An Apple TV user is the person selected in tvOS. A Plozz profile holds app preferences and library selections; its linked server user controls server access and history.

```plozz-diagram
apple-tv-profiles
```

## Set up each Apple TV user

1. **Choose the Apple TV user.** Select the person's user in Apple TV Control Center.
2. **Choose their Plozz profile.** Open Plozz and select the profile they should use. Complete any Profile Lock or Plex PIN check.
3. **Enable automatic sign-in.** Open **Settings > Profiles** and enable **Automatically Sign In** for this Apple TV user, not each Plozz profile.
4. **Repeat for each person.** Switch to their Apple TV user first.

Automatic sign-in starts off. Plozz remembers your profile choice either way; enabling it also restores authorized access at startup. Choosing another profile updates the remembered selection.

## What stays shared

Server sign-ins and the profile list stay shared. Each Apple TV user's remembered selection, automatic-sign-in choice and trusted startup access stay on this device, not in iCloud.

It does not create accounts or change permissions. Choose the server user and libraries within each [Plozz profile](/profiles-and-locks/).

## Keep authorization deliberate

> [!IMPORTANT]
> Automatic sign-in can restore previously verified Profile Lock and Plex PIN access without asking again at startup. Enable it only if people who can use that Apple TV user should have that access.

Manual switches still check authorization. Changes to the saved profile, lock, server user, or credentials may require selection or authentication again.

Plex Home can check a saved user's PIN during a network outage only after an online sign-in under this Apple TV user.

Turning off **Automatically Sign In** stops trusted startup access, not remembering your selection. Multiple profiles or required locks trigger selection; one unlocked profile can reopen directly. Other Apple TV users keep their choice.

## When you return to browsing

With automatic sign-in off, returning after leaving Plozz while browsing asks you to choose immediately if any profile has a Profile Lock or protected Plex user. Otherwise, multiple profiles trigger the picker after five minutes away.

This return check does not interrupt video, music, Live TV, or external-player handoff. Brief interruptions such as Control Center do not trigger it. Complete any required PIN check to resume browsing.
