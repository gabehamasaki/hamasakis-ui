import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "../src/components/alert";
import { Avatar } from "../src/components/avatar";
import { Badge } from "../src/components/badge";
import { Bubble } from "../src/components/bubble";
import { Button } from "../src/components/button";
import { Checkbox } from "../src/components/checkbox";
import { Field, Input } from "../src/components/form";
import { Progress } from "../src/components/progress";
import { Slider } from "../src/components/slider";
import { Switch } from "../src/components/switch";
import { Tabs } from "../src/components/tabs";
import { ToggleGroup } from "../src/components/toggle";
import { Window } from "../src/components/window";

const meta = { title: "Base/Temas" } satisfies Meta;

export default meta;

function Showcase() {
  const [tab, setTab] = useState("perfil");
  const [view, setView] = useState("grade");

  return (
    <div className="grid max-w-5xl gap-6 md:grid-cols-2">
      <Window title="Configurações">
        <Tabs
          options={[{ value: "perfil", label: "Perfil" }, { value: "conta", label: "Conta" }, { value: "avisos", label: "Avisos" }]}
          value={tab}
          onValueChange={setTab}
        />
        <Field label="Nome" hint="Aparece no seu perfil público.">
          <Input defaultValue="Hamasakis" />
        </Field>
        <Field label="E-mail" error="Informe um e-mail válido.">
          <Input invalid defaultValue="hamasakis@" />
        </Field>
        <label className="flex items-center gap-3">
          <Checkbox defaultChecked /> Receber novidades
        </label>
        <label className="flex items-center gap-3">
          <Switch defaultChecked /> Modo compacto
        </label>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="primary">Salvar</Button>
          <Button>Cancelar</Button>
          <Button variant="danger">Excluir</Button>
          <Button variant="ghost">Voltar</Button>
        </div>
      </Window>

      <div className="flex flex-col gap-6">
        <Window title="Projeto">
          <div className="flex items-center gap-3">
            <Avatar fallback="HA" status="online" />
            <div>
              <p className="font-display text-lg">hamasakis-ui</p>
              <p className="text-sm text-soft">Kit de UI pixel-art</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-1">
            <Badge>React</Badge>
            <Badge variant="lamp">Novo</Badge>
            <Badge variant="danger">Beta</Badge>
          </div>
          <Progress value={64} aria-label="Progresso" />
          <Slider defaultValue={40} aria-label="Volume" />
          <ToggleGroup
            options={[{ value: "grade", label: "Grade" }, { value: "lista", label: "Lista" }]}
            value={view}
            onValueChange={setView}
          />
        </Window>
        <Alert>
          <AlertTitle>Nova versão</AlertTitle>
          <AlertDescription>A v0.5.0 traz paletas de cor.</AlertDescription>
        </Alert>
        <Bubble>Olá! Escolha uma paleta na barra do Storybook.</Bubble>
      </div>
    </div>
  );
}

export const Vitrine: StoryObj = { render: () => <Showcase /> };
