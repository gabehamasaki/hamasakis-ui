import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../src/components/button";
import { Field, Form, Input, Textarea } from "../src/components/form";
import { Select } from "../src/components/select";
import { Window } from "../src/components/window";

const meta = { title: "Componentes/Form", component: Form } satisfies Meta<typeof Form>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Complete: Story = {
  render: () => (
    <div className="max-w-md">
      <Window title="Nova sala">
        <Form>
          <Field label="Nome" hint="Aparece na porta"><Input defaultValue="Escritório" /></Field>
          <Field label="Tipo">
            <Select
              name="kind"
              defaultValue="claude"
              options={[
                { value: "claude", label: "Claude" },
                { value: "antigravity", label: "Antigravity" },
              ]}
            />
          </Field>
          <Field label="Notas"><Textarea rows={3} /></Field>
          <div className="flex">
            <Button>Cancelar</Button>
            <Button variant="primary" type="submit">Salvar</Button>
          </div>
        </Form>
      </Window>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="max-w-md">
      <Field label="Nome"><Input disabled defaultValue="Somente leitura" /></Field>
    </div>
  ),
};

export const WithError: Story = {
  render: () => (
    <div className="max-w-md">
      <Field label="Nome" error="Informe um nome"><Input invalid defaultValue="" /></Field>
    </div>
  ),
};
