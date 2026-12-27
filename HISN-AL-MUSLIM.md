# Bibliothèque audio V62
- OpenDua dataset v0.0.5, by Ihsan Labs at the Human Development Fund, based on Hisn al-Muslim by Sa'id ibn Ali ibn Wahf al-Qahtani.
- Source: https://opendua.org/downloads ; versioned JSON https://opendua.org/v0.0.5/catalogue.json.
- OpenDua editorial text, transliteration, dataset structure and recitations by Muhammad Jumah are CC BY 4.0: https://opendua.org/licence/data and https://opendua.org/licence/audio.
- Rafik Omra adaptation: 132 French and Arabic chapter names, selected French meanings, flattened compact representation preserving ordered variation/step structure and source repetition instructions.
- 267 entries (230 with audio, 37 narratives/instructions); 249 distinct MP3 recordings. The audio is fetched from the source's versioned HTTPS CDN with user action, or explicitly downloaded into a separate Cache Storage cache for offline use. The guide's standard offline install does not download an additional 60 MB automatically.
- French renderings are working translations, not a religious review. Remaining meanings are explicitly marked as English and no extra religious prescriptions are asserted.

## V63
All 262 distinct recitation text records and all 123 distinct source context strings have a French working translation. This includes alternate wordings and Qur'anic passages, not a new religious ruling or a scholar-approved edition. The source Arabic and recordings have not been altered. Each audio is now checked against its exact size and SHA-256 digest from the original CC BY 4.0 archive during download. The device diagnostic checks cached bytes without fetch, then decodes each MP3 using the browser's Web Audio decoder, reporting missing, corrupted and undecodable files separately. The versioned audio cache name stays unchanged so earlier valid downloads remain available.

## V64
Automatic Wi-Fi download is enabled by default on every installation. It starts when an open, visible app detects an explicit Wi-Fi transport and no data saver, and stops on network changes away from verified Wi-Fi. Already cached and verified recordings are preserved and only missing files are fetched. A pause disables automatic downloads locally until reactivated. Where the browser does not expose transport type (including some Android and iOS browsers), no automatic bulk transfer is attempted; the user can explicitly confirm Wi-Fi and start manually. No inference from effectiveType is made, and background completion while the operating system suspends the PWA is not guaranteed.
