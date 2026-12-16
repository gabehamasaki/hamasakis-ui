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
    palette: {
      description: "Paleta",
      toolbar: {
        icon: "paintbrush",
        items: [
          { value: "galaxy", title: "Galaxy" },
          { value: "office", title: "Office" },
          { value: "gameboy", title: "Game Boy" },
          { value: "sakura", title: "Sakura" },
          { value: "ember", title: "Ember" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: "light", palette: "galaxy" },
  decorators: [
    (Story, context) => {
      document.documentElement.dataset.theme = context.globals.theme;
      document.documentElement.dataset.palette = context.globals.palette;
      return (
        <div className="min-h-screen bg-window p-6 text-text">
          <Story />
        </div>
      );
    },
  ],
  parameters: {
    layout: "fullscreen",
    viewport: {
      options: {
        mobile: { name: "Celular", styles: { width: "375px", height: "740px" }, type: "mobile" },
        tablet: { name: "Tablet", styles: { width: "820px", height: "1180px" }, type: "tablet" },
        notebook: { name: "Notebook", styles: { width: "1366px", height: "768px" }, type: "desktop" },
        desktop: { name: "Desktop", styles: { width: "1920px", height: "1080px" }, type: "desktop" },
      },
    },
  },
};

export default preview;
