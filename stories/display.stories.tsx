import type { Meta, StoryObj } from "@storybook/react-vite";
import { Accordion, Collapsible } from "../src/components/accordion";
import { Alert, AlertDescription, AlertTitle } from "../src/components/alert";
import { AspectRatio } from "../src/components/aspect-ratio";
import { Avatar } from "../src/components/avatar";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "../src/components/breadcrumb";
import { Button } from "../src/components/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../src/components/card";
import { Kbd } from "../src/components/kbd";
import { Pagination, PaginationContent, PaginationItem, PaginationLink } from "../src/components/pagination";
import { Progress } from "../src/components/progress";
import { Separator } from "../src/components/separator";
import { Skeleton } from "../src/components/skeleton";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "../src/components/table";

const meta = { title: "Componentes/Display", decorators: [(Story) => <div className="max-w-md"><Story /></div>] } satisfies Meta;

export default meta;
type Story = StoryObj;

export const CardStory: Story = {
  name: "Card",
  render: () => (
    <Card>
      <CardHeader>
        <CardTitle>Escritório</CardTitle>
        <CardDescription>3 agentes ativos</CardDescription>
      </CardHeader>
      <CardContent>Tudo funcionando, nenhum pedido pendente.</CardContent>
      <CardFooter><Button variant="primary">Abrir</Button></CardFooter>
    </Card>
  ),
};

export const AlertStory: Story = {
  name: "Alert",
  render: () => (
    <div className="flex flex-col gap-3">
      <Alert><AlertTitle>Atualização</AlertTitle><AlertDescription>Versão 1.20 disponível.</AlertDescription></Alert>
      <Alert variant="destructive"><AlertTitle>Erro</AlertTitle><AlertDescription>Falha ao conectar.</AlertDescription></Alert>
    </div>
  ),
};

export const AvatarStory: Story = {
  name: "Avatar",
  render: () => (
    <div className="flex items-center">
      <Avatar fallback="hg" size="sm" />
      <Avatar fallback="hg" />
      <Avatar fallback="hg" size="lg" />
      <Avatar fallback="x" src="/inexistente.png" />
    </div>
  ),
};

export const SkeletonStory: Story = {
  name: "Skeleton",
  render: () => (
    <div className="flex flex-col gap-2">
      <Skeleton className="h-6 w-2/3" />
      <Skeleton />
      <Skeleton className="w-1/2" />
    </div>
  ),
};

export const SeparatorStory: Story = {
  name: "Separator",
  render: () => (
    <div className="flex h-8 items-center gap-3">
      <span>Um</span><Separator orientation="vertical" /><span>Dois</span>
    </div>
  ),
};

export const ProgressStory: Story = {
  name: "Progress",
  render: () => (
    <div className="flex flex-col gap-3">
      <Progress value={0} />
      <Progress value={45} />
      <Progress value={100} />
    </div>
  ),
};

export const TableStory: Story = {
  name: "Table",
  render: () => (
    <Table>
      <TableCaption>Uso por agente</TableCaption>
      <TableHeader><TableRow><TableHead>Agente</TableHead><TableHead>Tokens</TableHead></TableRow></TableHeader>
      <TableBody>
        <TableRow><TableCell>Claude</TableCell><TableCell>12.400</TableCell></TableRow>
        <TableRow><TableCell>Antigravity</TableCell><TableCell>8.150</TableCell></TableRow>
      </TableBody>
    </Table>
  ),
};

export const BreadcrumbStory: Story = {
  name: "Breadcrumb",
  render: () => (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem><BreadcrumbLink href="#">Início</BreadcrumbLink></BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem><BreadcrumbLink href="#">Salas</BreadcrumbLink></BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem><BreadcrumbPage>Escritório</BreadcrumbPage></BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
};

export const PaginationStory: Story = {
  name: "Pagination",
  render: () => (
    <Pagination>
      <PaginationContent>
        {[1, 2, 3, 4].map((page) => (
          <PaginationItem key={page}><PaginationLink active={page === 2}>{page}</PaginationLink></PaginationItem>
        ))}
      </PaginationContent>
    </Pagination>
  ),
};

export const KbdStory: Story = {
  name: "Kbd",
  render: () => <p>Salvar com <Kbd>Ctrl</Kbd> + <Kbd>S</Kbd></p>,
};

export const AccordionStory: Story = {
  name: "Accordion",
  render: () => (
    <Accordion
      items={[
        { value: "a", title: "O que é o AgentHub?", content: "Um escritório isométrico para seus agentes." },
        { value: "b", title: "Funciona offline?", content: "Os agentes precisam das CLIs instaladas." },
      ]}
    />
  ),
};

export const CollapsibleStory: Story = {
  name: "Collapsible",
  render: () => <Collapsible title="Detalhes">Conteúdo recolhível.</Collapsible>,
};

export const AspectRatioStory: Story = {
  name: "AspectRatio",
  render: () => <AspectRatio ratio={16 / 9} className="grid place-items-center bg-bar">16:9</AspectRatio>,
};
