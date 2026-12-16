import type { Meta, StoryObj } from "@storybook/react-vite";
import { AlertDialog, AlertDialogContent, AlertDialogTrigger } from "../src/components/alert-dialog";
import { Button } from "../src/components/button";
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuTrigger } from "../src/components/context-menu";
import {
  DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from "../src/components/dropdown-menu";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "../src/components/hover-card";
import { Popover, PopoverContent, PopoverTrigger } from "../src/components/popover";
import { ScrollArea } from "../src/components/scroll-area";
import { Sheet, SheetClose, SheetContent, SheetTrigger } from "../src/components/sheet";
import { Toaster, toast } from "../src/components/toast";
import { Tooltip, TooltipProvider } from "../src/components/tooltip";

const meta = { title: "Componentes/Overlays", decorators: [(Story) => <div className="h-72"><Story /></div>] } satisfies Meta;

export default meta;
type Story = StoryObj;

export const TooltipStory: Story = {
  name: "Tooltip",
  render: () => (
    <TooltipProvider>
      <Tooltip content="Salvar alterações"><Button variant="primary">Passe o mouse</Button></Tooltip>
    </TooltipProvider>
  ),
};

export const PopoverStory: Story = {
  name: "Popover",
  render: () => (
    <Popover>
      <PopoverTrigger asChild><Button>Opções</Button></PopoverTrigger>
      <PopoverContent>Conteúdo solto ancorado no botão.</PopoverContent>
    </Popover>
  ),
};

export const HoverCardStory: Story = {
  name: "HoverCard",
  render: () => (
    <HoverCard>
      <HoverCardTrigger asChild><a href="#" className="underline">@hamasakis</a></HoverCardTrigger>
      <HoverCardContent>Dono do escritório.</HoverCardContent>
    </HoverCard>
  ),
};

export const DropdownMenuStory: Story = {
  name: "DropdownMenu",
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild><Button>Menu</Button></DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Sala</DropdownMenuLabel>
        <DropdownMenuItem>Renomear</DropdownMenuItem>
        <DropdownMenuCheckboxItem checked>Notificar</DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem disabled>Excluir</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

export const ContextMenuStory: Story = {
  name: "ContextMenu",
  render: () => (
    <ContextMenu>
      <ContextMenuTrigger className="grid h-32 place-items-center border-2 border-dashed border-line">
        Clique com o botão direito
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>Copiar</ContextMenuItem>
        <ContextMenuItem>Colar</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem>Excluir</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
};

export const SheetStory: Story = {
  name: "Sheet",
  render: () => (
    <Sheet>
      <SheetTrigger asChild><Button>Abrir painel</Button></SheetTrigger>
      <SheetContent title="Configurações">
        <p>Conteúdo do painel lateral.</p>
        <SheetClose asChild><Button>Fechar</Button></SheetClose>
      </SheetContent>
    </Sheet>
  ),
};

export const AlertDialogStory: Story = {
  name: "AlertDialog",
  render: () => (
    <AlertDialog>
      <AlertDialogTrigger asChild><Button variant="danger">Excluir sala</Button></AlertDialogTrigger>
      <AlertDialogContent
        title="Excluir sala?"
        description="Essa ação não pode ser desfeita."
        confirmLabel="Excluir"
        destructive
        onConfirm={() => {}}
      />
    </AlertDialog>
  ),
};

export const ScrollAreaStory: Story = {
  name: "ScrollArea",
  render: () => (
    <ScrollArea className="h-40 w-64 border-2 border-line bg-well">
      <ul className="p-2">{Array.from({ length: 20 }, (_, i) => <li key={i} className="py-1">Item {i + 1}</li>)}</ul>
    </ScrollArea>
  ),
};

export const ToastStory: Story = {
  name: "Toast",
  render: () => (
    <>
      <Button variant="primary" onClick={() => toast("Salvo", { description: "Sala atualizada." })}>Mostrar toast</Button>
      <Button variant="danger" onClick={() => toast("Falhou", { variant: "destructive" })}>Toast de erro</Button>
      <Toaster />
    </>
  ),
};
