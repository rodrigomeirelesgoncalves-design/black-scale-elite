import { CrmStore } from "@/types/crm";

const now = new Date();
const plus = (d: number) => new Date(now.getTime() + d * 86400000).toISOString();

export const demoStore: CrmStore = {
  users: [
    { id: "u1", name: "Ana Lima", email: "ana@agencia.com", role: "ADMIN" },
    { id: "u2", name: "Carlos Vendas", email: "carlos@agencia.com", role: "COMERCIAL" },
    { id: "u3", name: "Marina Ops", email: "marina@agencia.com", role: "OPERACIONAL" },
  ],
  leads: [
    { id: "l1", name: "Dra. Camila Ribeiro", company: "Psicologia Camila", niche: "Psicologia", city: "Curitiba", state: "PR", email: "camila@email.com", whatsapp: "41999990000", source: "Cold Email", interestedService: "Solução Completa", potentialTicket: 650, temperature: "QUENTE", score: 87, status: "NEGOCIACAO", stage: "NEGOCIACAO", ownerId: "u2", nextFollowUp: plus(1), lastContactAt: plus(-1), notes: "Quer iniciar em 7 dias." },
    { id: "l2", name: "Dr. Rafael Mendes", company: "PsiMentes", niche: "Psicologia", city: "São Paulo", state: "SP", email: "rafael@email.com", whatsapp: "11988887777", source: "Instagram", interestedService: "Assinatura", potentialTicket: 297, temperature: "MORNO", score: 62, status: "RESPONDEU", stage: "FOLLOWUP", ownerId: "u2", nextFollowUp: plus(2), lastContactAt: plus(-2), notes: "Aguardando proposta." },
    { id: "l3", name: "Clínica Bairro Feliz", company: "Bairro Feliz", niche: "Negócio Local", city: "Belo Horizonte", state: "MG", email: "contato@bairrofeliz.com", whatsapp: "31977776666", source: "Lista importada", interestedService: "SEO 60 páginas", potentialTicket: 497, temperature: "FRIO", score: 38, status: "EMAIL_2", stage: "CONTATO", ownerId: "u2", nextFollowUp: plus(3), lastContactAt: plus(-3), notes: "Sem resposta até agora." }
  ],
  clients: [
    { id: "c1", name: "Dra. Joseane Rezende", contact: "11911112222", contractType: "ASSINATURA", services: ["Solução Completa", "Instagram"], setupValue: 650, recurringValue: 497, startedAt: plus(-25), dueDeliveryAt: plus(10), projectStatus: "Em execução" },
    { id: "c2", name: "Acclinique", contact: "21988887777", contractType: "PAGAMENTO_UNICO", services: ["Solução Completa"], setupValue: 650, recurringValue: 0, startedAt: plus(-15), dueDeliveryAt: plus(5), projectStatus: "Onboarding" }
  ],
  projects: [
    { id: "p1", clientId: "c1", name: "Captação Psico Premium", serviceType: "Solução Completa", startedAt: plus(-25), dueAt: plus(10), status: "Em execução", progress: 63 },
    { id: "p2", clientId: "c2", name: "Setup inicial", serviceType: "Solução Completa", startedAt: plus(-15), dueAt: plus(5), status: "Onboarding", progress: 28 }
  ],
  tasks: [
    { id: "t1", title: "Publicar 50 páginas SEO", description: "Lote mensal 1", clientId: "c1", projectId: "p1", origin: "Template assinatura", type: "SEO", priority: "URGENTE", status: "EM_ANDAMENTO", ownerId: "u3", dueAt: plus(1), points: 13 },
    { id: "t2", title: "Revisão de site institucional", description: "Validação com cliente", clientId: "c2", projectId: "p2", origin: "Template solução completa", type: "Website", priority: "ALTA", status: "A_FAZER", ownerId: "u3", dueAt: plus(2), points: 8 },
    { id: "t3", title: "Enviar proposta comercial", description: "Lead Dra Camila", clientId: "", projectId: "", origin: "Pipeline", type: "Comercial", priority: "MEDIA", status: "A_FAZER", ownerId: "u2", dueAt: plus(0), points: 5 }
  ],
  revenue: [
    { id: "r1", clientId: "c1", service: "Assinatura", category: "RECORRENCIA", type: "RECEBIMENTO", expectedValue: 497, receivedValue: 497, status: "PAGO", dueAt: plus(-2), paidAt: plus(-2) },
    { id: "r2", clientId: "c2", service: "Setup", category: "SETUP", type: "ENTRADA", expectedValue: 650, receivedValue: 0, status: "PENDENTE", dueAt: plus(3) }
  ],
  rewards: [
    { id: "rw1", action: "lead_cadastrado", points: 2, createdAt: plus(-1) },
    { id: "rw2", action: "proposta_enviada", points: 5, createdAt: plus(-1) },
    { id: "rw3", action: "tarefa_urgente_concluida", points: 13, createdAt: plus(0) }
  ]
};
