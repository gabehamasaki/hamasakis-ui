import type { Preview } from "@storybook/react-vite";
import "./preview.css";

const preview: Preview = {
  globalTypes: {
    theme: {
      description: "Tema",
      toolbar: {
        icon: "circlehollow",
        items: [
          { value: "light", title: "Dia" },
          { value: "dark", title: "Noite" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: "light" },
  decorators: [
    (Story, context) => {
      document.documentElement.dataset.theme = context.globals.theme;
      return (
        <div className="min-h-screen bg-window p-6 text-text">
          <Story />
        </div>
      );
    },
  ],
  parameters: { layout: "fullscreen" },
};

export default preview;
