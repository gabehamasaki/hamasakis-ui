import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { AudioPlayer } from "../../src/chat/audio-player";
import { Transcript } from "../../src/chat/transcript";

const meta = { title: "Chat/Voz", decorators: [(Story) => <div className="flex max-w-xl flex-col gap-4"><Story /></div>] } satisfies Meta;

export default meta;
type Story = StoryObj;

const segments = [
  { start: 0, end: 4, speaker: "Você", text: "Me explica o que mudou no carrossel." },
  { start: 4, end: 11, speaker: "IA", text: "Agora ele aceita slidesPerView, autoplay que pausa no hover e pontinhos de navegação." },
  { start: 11, end: 16, speaker: "IA", text: "As setas também saíram de cima dos cards." },
];

export const Player: Story = {
  render: () => <AudioPlayer title="Resposta em voz" src="https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3" />,
};

function TranscriptDemo() {
  const [time, setTime] = useState(5);
  return <Transcript segments={segments} currentTime={time} onSeek={setTime} />;
}

export const Transcricao: Story = { name: "Transcrição", render: () => <TranscriptDemo /> };
