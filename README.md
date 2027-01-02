# Soft Story — Free Conversational AI Video Editor with Dubbing/Voiceovers and Captions

Soft Story is a free conversational AI video editor for the web. Tell it what to change, review the suggestion and keep editing on the same timeline. You don't need a subscription. AI features are pay-as-you-go.

**[Open AI Studio](https://softstoryaudio.com/studio?utm_source=github&utm_medium=referral&utm_campaign=studio02&utm_content=readme_start)** · [Download the practice files](https://github.com/wkdrns202/soft-story-ai-video-editor/archive/refs/heads/main.zip) · [한국어](README.ko.md)

## Make a six-second teaser with one prompt

[![ON AIR. A reel-to-reel tape deck and a microphone in a dim, blue-lit 3D recording studio.](assets/on-air-studio.jpg)](examples/on-air-teaser/README.md)

1. Sign in to the editor, import [`on-air-studio.mp4`](examples/on-air-teaser/on-air-studio.mp4), add it to the timeline and select it.
2. Ask for a six-second radio teaser. Our tested prompt asks for 3× speed, muted source audio, the title “ON AIR” for two seconds and the airtime caption for all six. The [sample guide](examples/on-air-teaser/README.md) includes the prompt and its English translation.
3. Review and apply the changes. Play the result, then try changing the caption by hand. The six-second export is silent.
4. Add an AI voiceover from a script. For another language, open the dubbing studio, upload your edit and review each line.

Basic editing and MP4 export are free after sign-in. Free-plan exports are watermarked. AI chat, voiceovers and dubbing use shared credits. Chat in the dubbing studio and the dubbing job are billed separately. [Plans and usage](https://softstoryaudio.com/pricing)

## Last Train: cut, caption and change the ending

[![Last Train. An orange train crosses a river at sunset as three lines of English dialogue appear.](assets/last-train-en.gif)](https://github.com/wkdrns202/soft-story-ai-video-editor/archive/refs/heads/main.zip)

*Last Train* · 10 seconds. The preview is cropped and captioned. The [offline exercise](examples/last-train/README.md) draws the scene and saves a silent MP4 with no text baked in. [English SRT](examples/last-train/en.srt) · [한국어 SRT](examples/last-train/ko.srt)

1. Unzip the [practice files](https://github.com/wkdrns202/soft-story-ai-video-editor/archive/refs/heads/main.zip) and open `examples/last-train/index.html` in desktop Chrome or Edge. Choose **Save MP4**. Sign in to the [web editor](https://softstoryaudio.com/studio/edit?utm_source=github&utm_medium=referral&utm_campaign=edit01&utm_content=en_start) and add `last-train.mp4`.
2. Select the clip and pause at **00:05**, when the train is centered on the bridge. Send this request in the AI chat.

   > Split the selected clip at the playhead.

3. Review the proposal and choose **Apply**. You should see two five-second clips. Try **Undo** to return to the original shot.
4. Open **Captions → Import captions (SRT)**, select `en.srt` or `ko.srt`, then choose **Captions only**. Play the scene and export an MP4.

You can also split the clip manually and finish the exercise without using AI. AI chat requires a signed-in account with available credits.

### Change the scene with one line

Select the last caption, then ask for a different ending.

> Replace the selected caption with “I was waiting for you.”

This changes the text on screen. To change the **spoken** line too, edit its script in the voice panel and review the credit estimate before regenerating it. Only that line is made again. The following voice clips and captions move together to fit.

- **Voiceover from text** — In a fresh copy of the project, import the SRT and choose **Make voices too**. Pick a voice that speaks the script’s language. Review the three lines before generating.
- **Dubbing an existing recording** — Open [Dubbing & Translation](https://softstoryaudio.com/studio/dub?utm_source=github&utm_medium=referral&utm_campaign=edit01&utm_content=en_dub) with a video you have permission to use. Choose a recording with speech. Upload it, translate the dialogue and refine the voice and captions line by line.

## What’s in this repository

This public repository contains examples and guides for the hosted editor. It includes the [ON AIR clip and guide](examples/on-air-teaser/README.md), the Last Train [animation source](examples/last-train/scene.js), a [small MP4 writer](examples/last-train/encode.js), two subtitle tracks and [more editing prompts](PROMPTS.md). You can run the Last Train exercise offline without installing dependencies. The editor runs on the web. Its application source and AI models are private.

For manual editing, the original media stays on your device. Dubbing requires an upload. Free-plan AI voices are for personal, noncommercial use and require attribution when shared. See the [terms](https://softstoryaudio.com/terms).

[Report an issue](https://github.com/wkdrns202/soft-story-ai-video-editor/issues/new/choose) using the sample and a timestamp. Please keep personal footage, voice samples and account details out of public issues.
