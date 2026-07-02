---
name: verify-skill-autoload
description: Use only when the user explicitly includes the exact phrase "skill canary storefront" to verify that repository skills are being auto-discovered and loaded in this workspace.
---

# Verify Skill Autoload

This is a diagnostic test skill.

Only use it when the user includes the exact phrase:

`skill canary storefront`

## Goal

Provide a clear, low-risk signal that repository skill auto-loading worked in the current workspace.

## Behavior

When triggered:

1. Do not modify any files.
2. Do not run any commands unless the user explicitly asks for extra verification.
3. Start the response with this exact first line:

```text
SKILL-CANARY storefront-autoload-ok
```

4. After that, briefly explain that the repository skill matched the trigger phrase and appears to have loaded successfully.

## Rules

- Never trigger on similar wording; require the exact phrase `skill canary storefront`.
- Keep the response short.
- Do not pretend this proves every skill works; it only verifies that this repository skill was auto-discovered for this prompt.
