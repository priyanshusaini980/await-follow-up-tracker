# Product improvements — 18 December 2026

## Local follow-up composer

[The composer](../await-mobile/src/components/MessageComposer.js) drafts polite, firm or final-escalation messages from the record title, contact, creation date, last contact and latest contact note. The [template logic](../await-mobile/src/lib/follow-up-message.js) runs on the device. Users can edit, copy or share a draft. Changing tone after editing asks before replacing the text. Copying and sharing never mark a message sent. **Log as sent** records the final text and updates the next check-in. Resolved items must be reopened before drafting.

## Backup and restore

[The format and merge rules](../await-mobile/src/lib/workspace-backup.js) validate versioned JSON before import. Settings exports records, activity, attachments and categories. The account and password are excluded. Backups are unencrypted, so store and share them carefully. The limit is 25 MB. Missing or non-portable attachments cause an export error instead of a partial backup.

Restore merges records. Identical records are skipped. An ID collision with different content creates a separate copy. Existing records are retained. The web app downloads or reads a local file. Native uses the system file picker and sharing sheet, with app-managed attachment copies. Native file handling still needs a physical preview-build check.

## Account and sync decision

The existing local sign-in remains available and is explicitly labelled as device-local in [the welcome screen](../await-mobile/src/components/WelcomeScreen.js) and [account flow](../await-mobile/src/components/AuthFlow.js). There is no remote identity provider, recovery or sync. Follow-up records and JSON backups have no app-level encryption. See the [privacy notice](../await-mobile/public-pages/privacy.html).

Cloud sync would require real authentication, per-user row-level access rules, a protected attachment store, an offline change queue, conflict and deletion rules, secure key handling, and a clear migration and recovery experience. Those pieces need a separate security review and a configured service. They remain future work. Existing local records are preserved.

## Verification and limits

The [QA record](qa-record.md) links the automated checks. [Workflow smoke](../await-mobile/scripts/workflow-smoke.cjs) exercises date editing, draft copying, sent history, resolution, JSON export/restore, reload and deletion in an isolated browser. [Backup tests](../await-mobile/tests/workspace-backup.test.cjs) cover malformed data, collisions and legacy contact text. [Composer tests](../await-mobile/tests/follow-up-message.test.cjs) cover tone, history and date boundaries. Native JavaScript exports are not signed binaries or physical-device tests.
