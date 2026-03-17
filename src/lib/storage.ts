import { demoStore } from "@/data/demo";
import { CrmStore, Lead, PipelineStage, RevenueEntry, Task } from "@/types/crm";

const KEY = "crm_agency_store_v1";

export const getStore = (): CrmStore => {
  const raw = localStorage.getItem(KEY);
  if (!raw) {
    localStorage.setItem(KEY, JSON.stringify(demoStore));
    return demoStore;
  }
  return JSON.parse(raw) as CrmStore;
};

export const saveStore = (store: CrmStore) => localStorage.setItem(KEY, JSON.stringify(store));

export const createLead = (lead: Lead) => {
  const store = getStore();
  store.leads.unshift(lead);
  store.rewards.unshift({ id: crypto.randomUUID(), action: "lead_cadastrado", points: 2, createdAt: new Date().toISOString() });
  saveStore(store);
};

export const moveLeadStage = (leadId: string, stage: PipelineStage) => {
  const store = getStore();
  const lead = store.leads.find((l) => l.id === leadId);
  if (!lead) return;
  lead.stage = stage;
  lead.lastContactAt = new Date().toISOString();
  if (stage === "GANHO") {
    lead.status = "FECHADO";
    const clientId = crypto.randomUUID();
    const projectId = crypto.randomUUID();
    store.clients.unshift({
      id: clientId,
      name: lead.name,
      contact: lead.whatsapp,
      contractType: "ASSINATURA",
      services: [lead.interestedService],
      setupValue: 650,
      recurringValue: 297,
      startedAt: new Date().toISOString(),
      dueDeliveryAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toISOString(),
      projectStatus: "Onboarding"
    });
    store.projects.unshift({ id: projectId, clientId, name: `Projeto ${lead.company}`, serviceType: lead.interestedService, startedAt: new Date().toISOString(), dueAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toISOString(), status: "Onboarding", progress: 5 });
    store.tasks.unshift({ id: crypto.randomUUID(), title: "Coleta de briefing", description: "Tarefa automática pós-fechamento", clientId, projectId, origin: "Automação pipeline", type: "Onboarding", priority: "ALTA", status: "A_FAZER", ownerId: "u3", dueAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 2).toISOString(), points: 8 });
    store.rewards.unshift({ id: crypto.randomUUID(), action: "venda_fechada", points: 20, createdAt: new Date().toISOString() });
  }
  saveStore(store);
};

export const updateTask = (task: Task) => {
  const store = getStore();
  store.tasks = store.tasks.map((t) => (t.id === task.id ? task : t));
  if (task.status === "CONCLUIDA") store.rewards.unshift({ id: crypto.randomUUID(), action: "tarefa_concluida", points: task.points, createdAt: new Date().toISOString() });
  saveStore(store);
};

export const updateRevenue = (entry: RevenueEntry) => {
  const store = getStore();
  store.revenue = store.revenue.map((r) => (r.id === entry.id ? entry : r));
  if (entry.status === "PAGO") store.rewards.unshift({ id: crypto.randomUUID(), action: "faturamento_recebido", points: 15, createdAt: new Date().toISOString() });
  saveStore(store);
};
