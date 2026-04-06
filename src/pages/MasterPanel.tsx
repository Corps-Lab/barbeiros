import {
  Building2,
  Plus,
  Search,
  MoreVertical,
  Users,
  DollarSign,
  ShieldCheck,
  Store,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  Layout
} from "lucide-react";
import { PageShell } from "../components/layout/PageShell";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Badge } from "../components/ui/Badge";
import { DataTable } from "../components/ui/DataTable";
import { KpiCard } from "../components/ui/KpiCard";
import { cn } from "../lib/utils";

const units = [
  { id: '1', name: 'Downtown Loft', owner: 'Alexandre Torres', plan: 'Enterprise', status: 'Ativo', revenue: 'R$ 54.200', barbers: 8, uptime: '99.9%' },
  { id: '2', name: 'West Side Barbers', owner: 'Rodrigo Faro', plan: 'Professional', status: 'Ativo', revenue: 'R$ 32.100', barbers: 4, uptime: '100%' },
  { id: '3', name: 'Vintage Barber Shop', owner: 'Marcos Mion', plan: 'Basic', status: 'Inativo', revenue: 'R$ 0', barbers: 2, uptime: '0%' },
  { id: '4', name: 'Royal Barber Club', owner: 'Tiago Leifert', plan: 'Enterprise', status: 'Ativo', revenue: 'R$ 48.900', barbers: 6, uptime: '99.8%' },
];

export default function MasterPanel() {
  return (
    <PageShell>
      <div className="space-y-12">
        {/* Header Master */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 animate-in slide-in-from-top-6 duration-700">
          <div className="flex items-start gap-6">
            <div className="w-16 h-16 rounded-[24px] bg-graphite-black flex items-center justify-center text-accent-primary shadow-2xl border border-white/10 shrink-0 shadow-accent-primary/20">
              <ShieldCheck size={36} />
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge tone="accent" variant="soft" className="font-black text-[9px] px-3 py-1 uppercase tracking-widest bg-accent-primary/10 text-accent-primary border-none">CENTRAL DE CONTROLE</Badge>
                <div className="w-1 h-1 bg-border-soft rounded-full" />
                <span className="text-xs font-bold text-text-muted">Acesso de Administrador Master</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-text-primary uppercase leading-tight">
                PAINEL <span className="text-accent-primary underline underline-offset-8 decoration-accent-primary/30 text-stroke">SaaS MASTER</span>
              </h1>
              <p className="text-text-secondary text-sm md:text-base font-medium max-w-2xl leading-relaxed">
                Gestão centralizada de infraestrutura, billing e performance global para sua rede de barbearias.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
             <Button variant="secondary" className="group">
                Logs do Sistema <ExternalLink size={16} className="ml-2 opacity-50 group-hover:opacity-100 transition-opacity" />
             </Button>
             <Button variant="primary" className="gap-3 shadow-xl shadow-accent-primary/20 scale-105">
                <Plus size={20} />
                Provisionar Nova Unidade
             </Button>
          </div>
        </div>

        {/* Global Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 animate-in fade-in zoom-in-95 duration-700 delay-100">
            <KpiCard label="Ecossistema Total" value="4 Unidades" icon={Building2} tone="accent" />
            <KpiCard label="Receita Recorrente (MRR)" value="R$ 135.2k" icon={DollarSign} delta={5} />
            <KpiCard label="Capital Humano" value="20 Profiss." icon={Users} />
            <KpiCard label="Integridade da Rede" value="99.9%" icon={ShieldCheck} delta={0.1} trend="up" />
        </div>

        {/* Units Management */}
        <Card className="border-none shadow-2xl bg-bg-surface overflow-hidden animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            <CardHeader className="flex flex-col md:flex-row items-center justify-between gap-6 p-8 border-b border-border-soft/50 bg-bg-sidebar/30">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-midnight-slate flex items-center justify-center text-accent-primary shadow-sm">
                        <Store size={24} />
                    </div>
                    <div>
                        <CardTitle className="text-xl font-black tracking-tight">Gestão de Unidades</CardTitle>
                        <CardDescription>CONTROLE DE TENANTS E ASSINATURAS</CardDescription>
                    </div>
                </div>
                <div className="flex items-center gap-4 w-full md:w-auto">
                    <div className="relative flex-1 md:flex-none min-w-[280px]">
                        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
                        <Input placeholder="Buscar por unidade ou proprietário..." className="pl-12 h-12 text-sm font-bold bg-bg-card-hover border-transparent focus:border-accent-primary/30 transition-all shadow-none" />
                    </div>
                    <Button variant="secondary" size="md" className="h-12 w-12 p-0 rounded-xl">
                        <Layout size={20} />
                    </Button>
                </div>
            </CardHeader>
            <CardContent className="p-0">
                <DataTable
                    columns={[
                        {
                            header: 'UNIDADE OPERACIONAL',
                            accessor: (item) => (
                                <div className="flex items-center gap-4 pl-4">
                                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-bg-card-hover to-border-soft flex items-center justify-center text-accent-primary font-black border border-border-soft group-hover:scale-110 transition-transform">
                                        {item.name.split(' ').map((n: string) => n[0]).join('')}
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="font-black text-text-primary text-sm tracking-tight">{item.name}</span>
                                        <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest">ID: #00{item.id}2024</span>
                                    </div>
                                </div>
                            )
                        },
                        {
                            header: 'PROPRIETÁRIO / CEO',
                            accessor: (item) => (
                                <div className="flex flex-col">
                                    <span className="font-bold text-sm text-text-primary">{item.owner}</span>
                                    <span className="text-[10px] font-bold text-accent-primary uppercase tracking-tighter">CONTA MASTER</span>
                                </div>
                            )
                        },
                        {
                            header: 'PLANO ATIVO',
                            accessor: (item) => (
                                <div className="flex flex-col gap-1">
                                    <Badge tone="accent" variant="soft" className="w-fit font-black uppercase text-[9px] tracking-widest px-3 py-1 bg-accent-soft text-accent-primary border-none">{item.plan}</Badge>
                                    <span className="text-[9px] font-bold text-text-muted pl-1">RENOVA EM 20/04</span>
                                </div>
                            )
                        },
                        {
                            header: 'MÉTRICAS (REC. / PROF.)',
                            accessor: (item) => (
                                <div className="flex items-center gap-6">
                                    <div className="flex flex-col">
                                        <span className="text-sm font-black text-text-primary">{item.revenue}</span>
                                        <span className="text-[10px] font-bold text-success uppercase flex items-center gap-1"><TrendingUp size={10} /> +8.4%</span>
                                    </div>
                                    <div className="w-[1px] h-6 bg-border-soft" />
                                    <div className="flex flex-col">
                                        <span className="text-sm font-black text-text-primary">{item.barbers}</span>
                                        <span className="text-[10px] font-bold text-text-muted uppercase tracking-tighter">BARBEIROS</span>
                                    </div>
                                </div>
                            )
                        },
                        {
                            header: 'SISTEMA / UPTIME',
                            accessor: (item) => (
                                <div className="flex items-center gap-2">
                                    <div className={cn(
                                        "w-2 h-2 rounded-full",
                                        item.status === 'Ativo' ? "bg-success shadow-[0_0_8px_rgba(34,197,94,0.5)]" : "bg-danger"
                                    )} />
                                    <span className="text-xs font-black uppercase tracking-widest">{item.uptime}</span>
                                </div>
                            )
                        }
                    ]}
                    data={units}
                    rowActions={() => (
                        <div className="flex items-center gap-2 pr-6">
                            <Button variant="secondary" size="sm" className="font-black text-[10px] h-9 px-6 tracking-widest hover:bg-midnight-slate hover:text-white transition-all uppercase">Configurações</Button>
                            <Button variant="ghost" size="sm" className="p-0 h-9 w-9 rounded-full hover:bg-bg-card-hover transition-all text-text-muted"><MoreVertical size={18} /></Button>
                        </div>
                    )}
                />
            </CardContent>
            <CardFooter className="justify-between border-t border-border-soft/50 p-6 bg-bg-card-hover/20">
                <p className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em]">Total de 4 unidades provisionadas no cluster global</p>
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" className="text-[10px] font-black uppercase tracking-widest text-text-muted hover:text-accent-primary gap-2">Ver Relatório Global <ChevronRight size={14} /></Button>
                </div>
            </CardFooter>
        </Card>
      </div>
    </PageShell>
  );
}
