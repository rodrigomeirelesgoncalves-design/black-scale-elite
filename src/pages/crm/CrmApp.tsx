import { useMemo, useState } from "react";
import { DollarSign, Kanban, LayoutDashboard, ListTodo, Trophy, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getStore, createLead, moveLeadStage, updateRevenue, updateTask } from "@/lib/storage";
import { Lead, PipelineStage } from "@/types/crm";

const stages: PipelineStage[] = ["PROSPECCAO", "CONTATO", "FOLLOWUP", "REUNIAO", "PROPOSTA", "NEGOCIACAO", "GANHO", "PERDIDO"];

export default function CrmApp() {
  const [store, setStore] = useState(() => getStore());
  const [tab, setTab] = useState("dashboard");
  const [leadName, setLeadName] = useState("");

  const refresh = () => setStore(getStore());
  const mrr = useMemo(() => store.revenue.filter((r) => r.status === "PAGO").reduce((acc, r) => acc + r.receivedValue, 0), [store]);
  const todayPoints = useMemo(() => store.rewards.filter((r) => new Date(r.createdAt).toDateString() === new Date().toDateString()).reduce((a, b) => a + b.points, 0), [store]);

  const addLead = () => {
    if (!leadName) return;
    const lead: Lead = {
      id: crypto.randomUUID(),
      name: leadName,
      company: leadName,
      niche: "Psicologia",
      city: "São Paulo",
      state: "SP",
      email: `${leadName.toLowerCase().replace(/\s/g, "")}@mail.com`,
      whatsapp: "11999998888",
      source: "Manual",
      interestedService: "Solução Completa",
      potentialTicket: 650,
      temperature: "MORNO",
      score: 50,
      status: "NOVO_LEAD",
      stage: "PROSPECCAO",
      ownerId: "u2",
      nextFollowUp: new Date().toISOString(),
      lastContactAt: new Date().toISOString(),
      notes: "Cadastro rápido"
    };
    createLead(lead);
    setLeadName("");
    refresh();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="grid grid-cols-[240px_1fr]">
        <aside className="border-r border-slate-800 p-4 space-y-2 sticky top-0 h-screen">
          <h1 className="text-xl font-bold">Agency CRM Pro</h1>
          {[
            ["dashboard", "Dashboard", LayoutDashboard],
            ["leads", "Leads", Users],
            ["pipeline", "Pipeline", Kanban],
            ["tasks", "Tarefas", ListTodo],
            ["finance", "Faturamento", DollarSign],
            ["score", "Pontuação", Trophy],
          ].map(([k, label, Icon]) => (
            <Button key={k} variant={tab === k ? "secondary" : "ghost"} className="w-full justify-start" onClick={() => setTab(k as string)}>
              <Icon className="mr-2 h-4 w-4" /> {label}
            </Button>
          ))}
        </aside>
        <main className="p-6 space-y-6">
          {tab === "dashboard" && (
            <div className="grid md:grid-cols-4 gap-4">
              <Metric title="Leads novos" value={String(store.leads.length)} />
              <Metric title="Clientes ativos" value={String(store.clients.length)} />
              <Metric title="Projetos em andamento" value={String(store.projects.length)} />
              <Metric title="Receita recebida" value={`R$ ${mrr.toFixed(2)}`} />
              <Card className="md:col-span-2 bg-slate-900 border-slate-800"><CardHeader><CardTitle>Próximos follow-ups</CardTitle></CardHeader><CardContent>{store.leads.slice(0, 4).map((l) => <p key={l.id} className="text-sm mb-2">{l.name} · {new Date(l.nextFollowUp).toLocaleDateString("pt-BR")}</p>)}</CardContent></Card>
              <Card className="md:col-span-2 bg-slate-900 border-slate-800"><CardHeader><CardTitle>Produtividade</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{todayPoints} pts hoje</p><p className="text-sm text-slate-400">Nível atual: Ouro</p></CardContent></Card>
            </div>
          )}

          {tab === "leads" && (
            <Card className="bg-slate-900 border-slate-800"><CardHeader><CardTitle>Leads e Prospecção</CardTitle></CardHeader><CardContent>
              <div className="flex gap-2 mb-4"><Input value={leadName} onChange={(e) => setLeadName(e.target.value)} placeholder="Novo lead" /><Button onClick={addLead}>Cadastrar lead</Button></div>
              <Table><TableHeader><TableRow><TableHead>Lead</TableHead><TableHead>Serviço</TableHead><TableHead>Score</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
                <TableBody>{store.leads.map((l) => <TableRow key={l.id}><TableCell>{l.name}</TableCell><TableCell>{l.interestedService}</TableCell><TableCell>{l.score}</TableCell><TableCell><Badge>{l.status}</Badge></TableCell></TableRow>)}</TableBody>
              </Table>
            </CardContent></Card>
          )}

          {tab === "pipeline" && (
            <div className="grid grid-cols-4 gap-3">
              {stages.map((stage) => (
                <Card key={stage} className="bg-slate-900 border-slate-800" onDragOver={(e) => e.preventDefault()} onDrop={(e) => {
                  const id = e.dataTransfer.getData("text/plain");
                  moveLeadStage(id, stage);
                  refresh();
                }}>
                  <CardHeader><CardTitle className="text-sm">{stage}</CardTitle></CardHeader>
                  <CardContent className="space-y-2">
                    {store.leads.filter((l) => l.stage === stage).map((lead) => (
                      <div key={lead.id} draggable onDragStart={(e) => e.dataTransfer.setData("text/plain", lead.id)} className="rounded border border-slate-700 p-2 cursor-grab">
                        <p className="font-medium text-sm">{lead.name}</p>
                        <p className="text-xs text-slate-400">R$ {lead.potentialTicket}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {tab === "tasks" && (
            <Card className="bg-slate-900 border-slate-800"><CardHeader><CardTitle>Tarefas operacionais</CardTitle></CardHeader><CardContent>
              {store.tasks.map((task) => (
                <div key={task.id} className="flex items-center justify-between border-b border-slate-800 py-3">
                  <div><p>{task.title}</p><p className="text-xs text-slate-400">{task.priority} · {new Date(task.dueAt).toLocaleDateString("pt-BR")}</p></div>
                  <Button size="sm" variant={task.status === "CONCLUIDA" ? "secondary" : "outline"} onClick={() => { updateTask({ ...task, status: "CONCLUIDA" }); refresh(); }}>
                    {task.status === "CONCLUIDA" ? "Concluída" : "Concluir"}
                  </Button>
                </div>
              ))}
            </CardContent></Card>
          )}

          {tab === "finance" && (
            <Card className="bg-slate-900 border-slate-800"><CardHeader><CardTitle>Faturamento</CardTitle></CardHeader><CardContent>
              {store.revenue.map((r) => (
                <div key={r.id} className="flex items-center justify-between border-b border-slate-800 py-3">
                  <div><p>{r.service} · R$ {r.expectedValue}</p><p className="text-xs text-slate-400">{r.status}</p></div>
                  <Button size="sm" onClick={() => { updateRevenue({ ...r, status: "PAGO", receivedValue: r.expectedValue, paidAt: new Date().toISOString() }); refresh(); }}>Marcar pago</Button>
                </div>
              ))}
            </CardContent></Card>
          )}

          {tab === "score" && (
            <Card className="bg-slate-900 border-slate-800"><CardHeader><CardTitle>Pontuação e recompensas</CardTitle></CardHeader><CardContent>
              <p className="mb-4">Total acumulado: {store.rewards.reduce((a, b) => a + b.points, 0)} pontos</p>
              {store.rewards.slice(0, 10).map((r) => <p key={r.id} className="text-sm mb-1">+{r.points} · {r.action}</p>)}
            </CardContent></Card>
          )}
        </main>
      </div>
    </div>
  );
}

function Metric({ title, value }: { title: string; value: string }) {
  return <Card className="bg-slate-900 border-slate-800"><CardHeader><CardTitle className="text-sm text-slate-400">{title}</CardTitle></CardHeader><CardContent><p className="text-3xl font-semibold">{value}</p></CardContent></Card>;
}
