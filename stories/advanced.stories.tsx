import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ColumnDef } from "@tanstack/react-table";
import { Button } from "../src/components/button";
import { Calendar } from "../src/components/calendar";
import { Carousel } from "../src/components/carousel";
import { Chart } from "../src/components/chart";
import { Combobox } from "../src/components/combobox";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "../src/components/command";
import { DataTable } from "../src/components/data-table";
import { DatePicker } from "../src/components/date-picker";
import { Drawer, DrawerClose, DrawerContent, DrawerTrigger } from "../src/components/drawer";
import { InputOTP } from "../src/components/input-otp";
import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarSeparator, MenubarTrigger } from "../src/components/menubar";
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "../src/components/navigation-menu";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "../src/components/resizable";
import { Sidebar, SidebarGroup, SidebarHeader, SidebarItem } from "../src/components/sidebar";

const meta = { title: "Componentes/Advanced", decorators: [(Story) => <div className="min-h-80 max-w-xl"><Story /></div>] } satisfies Meta;

export default meta;
type Story = StoryObj;

const agents = [
  { value: "claude", label: "Claude" },
  { value: "antigravity", label: "Antigravity" },
  { value: "gemini", label: "Gemini" },
];

export const MenubarStory: Story = {
  name: "Menubar",
  render: () => (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>Arquivo</MenubarTrigger>
        <MenubarContent><MenubarItem>Novo</MenubarItem><MenubarItem>Abrir</MenubarItem><MenubarSeparator /><MenubarItem>Sair</MenubarItem></MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Editar</MenubarTrigger>
        <MenubarContent><MenubarItem>Desfazer</MenubarItem></MenubarContent>
      </MenubarMenu>
    </Menubar>
  ),
};

export const NavigationMenuStory: Story = {
  name: "NavigationMenu",
  render: () => (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Produto</NavigationMenuTrigger>
          <NavigationMenuContent><p>Escritório isométrico para agentes.</p></NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem><NavigationMenuLink href="#">Docs</NavigationMenuLink></NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  ),
};

export const CommandStory: Story = {
  name: "Command",
  render: () => (
    <Command>
      <CommandInput placeholder="Digite um comando..." />
      <CommandList>
        <CommandEmpty>Nada encontrado.</CommandEmpty>
        <CommandGroup heading="Salas"><CommandItem>Escritório</CommandItem><CommandItem>Laboratório</CommandItem></CommandGroup>
        <CommandGroup heading="Ações"><CommandItem>Contratar agente</CommandItem></CommandGroup>
      </CommandList>
    </Command>
  ),
};

export const ComboboxStory: Story = {
  name: "Combobox",
  render: () => {
    const [value, setValue] = useState<string>();
    return <Combobox aria-label="Agente" options={agents} value={value} onValueChange={setValue} />;
  },
};

export const CalendarStory: Story = {
  name: "Calendar",
  render: () => {
    const [date, setDate] = useState<Date | undefined>(new Date(2026, 11, 15));
    return <div className="relative w-fit border-2 border-line bg-well"><Calendar mode="single" selected={date} onSelect={setDate} defaultMonth={new Date(2026, 11)} /></div>;
  },
};

export const DatePickerStory: Story = {
  name: "DatePicker",
  render: () => {
    const [date, setDate] = useState<Date>();
    return <DatePicker value={date} onValueChange={setDate} />;
  },
};

export const CarouselStory: Story = {
  name: "Carousel",
  render: () => (
    <Carousel>
      {["Um", "Dois", "Três"].map((text) => <div key={text} className="grid h-32 place-items-center bg-bar font-display text-2xl">{text}</div>)}
    </Carousel>
  ),
};

export const CarouselMultiple: Story = {
  name: "Carousel (vários, autoplay e bolinhas)",
  decorators: [(Story) => <div className="max-w-3xl"><Story /></div>],
  render: () => (
    <Carousel slidesPerView={2} autoplay={3000} dots framed={false}>
      {["Um", "Dois", "Três", "Quatro"].map((text) => (
        <div key={text} className="pixel-box m-[3px] grid h-32 place-items-center bg-window font-display text-2xl">{text}</div>
      ))}
    </Carousel>
  ),
};

const usage = [
  { day: "Seg", claude: 12, antigravity: 8 },
  { day: "Ter", claude: 18, antigravity: 5 },
  { day: "Qua", claude: 9, antigravity: 14 },
];

export const ChartStory: Story = {
  name: "Chart",
  render: () => (
    <Chart data={usage} xKey="day" series={[{ key: "claude", label: "Claude" }, { key: "antigravity", label: "Antigravity", color: "var(--antigravity)" }]} />
  ),
};

type Row = { agent: string; tokens: number };
const columns: ColumnDef<Row>[] = [
  { accessorKey: "agent", header: "Agente" },
  { accessorKey: "tokens", header: "Tokens" },
];

export const DataTableStory: Story = {
  name: "DataTable",
  render: () => (
    <DataTable columns={columns} data={[{ agent: "Claude", tokens: 12400 }, { agent: "Antigravity", tokens: 8150 }, { agent: "Gemini", tokens: 3000 }]} />
  ),
};

export const SidebarStory: Story = {
  name: "Sidebar",
  render: () => (
    <div className="flex h-72 border-2 border-line">
      <Sidebar>
        <SidebarHeader>AgentHub</SidebarHeader>
        <SidebarGroup label="Salas">
          <SidebarItem active>Escritório</SidebarItem>
          <SidebarItem>Laboratório</SidebarItem>
        </SidebarGroup>
      </Sidebar>
    </div>
  ),
};

export const ResizableStory: Story = {
  name: "Resizable",
  render: () => (
    <div className="h-40">
      <ResizablePanelGroup orientation="horizontal">
        <ResizablePanel defaultSize={40}><div className="grid h-full place-items-center">Esquerda</div></ResizablePanel>
        <ResizableHandle />
        <ResizablePanel defaultSize={60}><div className="grid h-full place-items-center">Direita</div></ResizablePanel>
      </ResizablePanelGroup>
    </div>
  ),
};

export const InputOTPStory: Story = {
  name: "InputOTP",
  render: () => <InputOTP length={6} />,
};

export const DrawerStory: Story = {
  name: "Drawer",
  render: () => (
    <Drawer>
      <DrawerTrigger asChild><Button>Abrir gaveta</Button></DrawerTrigger>
      <DrawerContent title="Detalhes">
        <p>Conteúdo que sobe de baixo.</p>
        <DrawerClose asChild><Button>Fechar</Button></DrawerClose>
      </DrawerContent>
    </Drawer>
  ),
};
