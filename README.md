# Soft Story — Free Conversational AI Video Editor with Dubbing/Voiceovers and Captions

**Soft Story is a free video editor you can control by chatting with AI.** Ask for a change, review the proposal, then apply it or undo it. When a voiceover line changes, regenerate just that line. The following voice clips and captions move together to fit.

**[Open the editor](https://softstoryaudio.com/studio/edit?utm_source=github&utm_medium=referral&utm_campaign=edit01&utm_content=en)** · [Download the practice files](https://github.com/wkdrns202/soft-story-ai-video-editor/archive/refs/heads/main.zip) · [한국어](README.ko.md)

[![Last Train. An orange train crosses a river at sunset as three lines of English dialogue appear.](assets/last-train-en.gif)](https://github.com/wkdrns202/soft-story-ai-video-editor/archive/refs/heads/main.zip)

*Last Train* · 10 seconds. The preview is cropped and captioned. The [offline exercise](examples/last-train/README.md) draws the scene and saves a silent MP4 with no text baked in. [English SRT](examples/last-train/en.srt) · [한국어 SRT](examples/last-train/ko.srt)

## Make your first edit

1. Unzip the [practice files](https://github.com/wkdrns202/soft-story-ai-video-editor/archive/refs/heads/main.zip) and open `examples/last-train/index.html` in desktop Chrome or Edge. Choose **Save MP4**. Sign in to the [web editor](https://softstoryaudio.com/studio/edit?utm_source=github&utm_medium=referral&utm_campaign=edit01&utm_content=en_start) and add `last-train.mp4`.
2. Select the clip and pause at **00:05**, when the train is centered on the bridge. Open the chat bubble and send this request.

   > Split the selected clip at the playhead.

3. Review the proposal and choose **Apply**. You should see two five-second clips. Try **Undo** to return to the original shot.
4. Open **Captions → Import captions (SRT)**, select `en.srt` or `ko.srt`, then choose **Captions only**. Play the scene and export an MP4.

You can also split the clip manually and finish the exercise without using AI. Basic editing and MP4 export are free. AI chat requires a signed-in account with available credits. Generating speech and dubbing use credits. [Plans and usage](https://softstoryaudio.com/pricing)

## Change the scene with one line

Select the last caption, then ask for a different ending.

> Replace the selected caption with “I was waiting for you.”

This changes the text on screen. To change the **spoken** line too, edit its script in the voice panel and review the credit estimate before regenerating it.

- **Voiceover from text** — In a fresh copy of the project, import the SRT and choose **Make voices too**. Pick a voice that speaks the script’s language. Review the three lines before generating.
- **Dubbing an existing recording** — Open [Dubbing & Translation](https://softstoryaudio.com/studio/dub?utm_source=github&utm_medium=referral&utm_campaign=edit01&utm_content=en_dub) with a video you have permission to use. Choose a recording with speech. Upload it, translate the dialogue and refine the voice and captions line by line.

## What’s in this repository

This is the practice kit for the hosted editor. It includes the [animation source](examples/last-train/scene.js), a [small MP4 writer](examples/last-train/encode.js), two subtitle tracks and [more editing prompts](PROMPTS.md). You can run the exercise offline without installing dependencies. The editor runs on the web. Its application source and AI models are private.

For manual editing, the original media stays on your device. Dubbing requires an upload. Free-plan AI voices are for personal, noncommercial use and require attribution when shared. See the [terms](https://softstoryaudio.com/terms).

[Report an issue](https://github.com/wkdrns202/soft-story-ai-video-editor/issues/new/choose) using the sample and a timestamp. Please keep personal footage, voice samples and account details out of public issues.
