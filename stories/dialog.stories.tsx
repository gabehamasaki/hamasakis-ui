import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../src/components/button";
import { Dialog } from "../src/components/dialog";

const meta = { title: "Componentes/Dialog", component: Dialog } satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { open: false, onClose: () => {}, title: "", children: null },
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button variant="primary" onClick={() => setOpen(true)}>Abrir</Button>
        <Dialog open={open} onClose={() => setOpen(false)} title="Excluir sala?">
          <p>Os agentes dessa sala voltam para o escritório.</p>
          <div className="flex justify-end">
            <Button onClick={() => setOpen(false)}>Cancelar</Button>
            <Button variant="danger" onClick={() => setOpen(false)}>Excluir</Button>
          </div>
        </Dialog>
      </>
    );
  },
};
