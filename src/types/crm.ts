export type Role = "ADMIN" | "COMERCIAL" | "OPERACIONAL" | "FINANCEIRO" | "VISUALIZACAO";
export type LeadStatus = "NOVO_LEAD" | "PESQUISAR" | "EMAIL_1" | "EMAIL_2" | "EMAIL_3" | "RESPONDEU" | "NEGOCIACAO" | "PROPOSTA" | "FECHADO" | "PERDIDO" | "SEM_RESPOSTA";
export type PipelineStage = "PROSPECCAO" | "CONTATO" | "FOLLOWUP" | "REUNIAO" | "PROPOSTA" | "NEGOCIACAO" | "GANHO" | "PERDIDO";
export type TaskStatus = "A_FAZER" | "EM_ANDAMENTO" | "BLOQUEADA" | "AGUARDANDO_CLIENTE" | "CONCLUIDA" | "ATRASADA";
export type TaskPriority = "BAIXA" | "MEDIA" | "ALTA" | "URGENTE";

export interface User { id: string; name: string; email: string; role: Role; }
export interface Lead {
  id: string; name: string; company: string; niche: string; city: string; state: string; email: string; whatsapp: string;
  source: string; interestedService: string; potentialTicket: number; temperature: "FRIO" | "MORNO" | "QUENTE";
  score: number; status: LeadStatus; stage: PipelineStage; ownerId: string; nextFollowUp: string; lastContactAt: string; notes: string;
}
export interface Client {
  id: string; name: string; contact: string; contractType: "PAGAMENTO_UNICO" | "ASSINATURA"; services: string[];
  setupValue: number; recurringValue: number; startedAt: string; dueDeliveryAt: string; projectStatus: string;
}
export interface Project { id: string; clientId: string; name: string; serviceType: string; startedAt: string; dueAt: string; status: string; progress: number; }
export interface Task {
  id: string; title: string; description: string; clientId: string; projectId: string; origin: string; type: string;
  priority: TaskPriority; status: TaskStatus; ownerId: string; dueAt: string; points: number;
}
export interface RevenueEntry {
  id: string; clientId: string; service: string; category: "SETUP" | "RECORRENCIA" | "EXTRA"; type: "RECEBIMENTO" | "ENTRADA";
  expectedValue: number; receivedValue: number; status: "PENDENTE" | "PAGO_PARCIAL" | "PAGO" | "ATRASADO" | "CANCELADO"; dueAt: string; paidAt?: string;
}
export interface RewardEvent { id: string; action: string; points: number; createdAt: string; }
export interface CrmStore { users: User[]; leads: Lead[]; clients: Client[]; projects: Project[]; tasks: Task[]; revenue: RevenueEntry[]; rewards: RewardEvent[]; }
