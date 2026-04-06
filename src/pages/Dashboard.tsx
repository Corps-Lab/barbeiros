import {
  TrendingUp,
  Users,
  Calendar,
  DollarSign,
  Clock,
  Star,
  CheckCircle2,
  PlayCircle,
  MoreVertical,
  ChevronRight,
  ArrowUpRight,
  Target,
  Zap,
  Briefcase,
  Scissors
} from "lucide-react";
import { PageShell } from "../components/layout/PageShell";
import { KpiCard } from "../components/ui/KpiCard";
import { LineChartCard } from "../components/charts/LineChartCard";
import { BarChartCard } from "../components/charts/BarChartCard";
import { InsightCard } from "../components/ui/InsightCard";
import { DataTable } from "../components/ui/DataTable";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "../components/ui/Card";

const kpiData = [
  { label: "Receita Bruta Hoje", value: "R$ 2.450,00", delta: 12, trend: 'up' as const, icon: DollarSign, tone: 'accent' as const },
  { label: "Receita Mensal", value: "R$ 48.920,00", delta: 8, trend: 'up' as const, icon: TrendingUp },
  { label: "Atendimentos", value: "18", delta: -5, trend: 'down' as const, icon: Calendar },
  { label: "Ticket Médio", value: "R$ 136,00", delta: 4, trend: 'up' as const, icon: Star },
  { label: "Ocupação %", value: "84%", delta: 15, trend: 'up' as const, icon: Clock },
  { label: "Novos VIPs", value: "12", delta: 2, trend: 'up' as const, icon: Users },
];

const revenueData = [
  { name: 'Seg', faturamento: 2100, anterior: 1900 },
  { name: 'Ter', faturamento: 1800, anterior: 2000 },
  { name: 'Qua', faturamento: 2400, anterior: 2100 },
  { name: 'Qui', faturamento: 2800, anterior: 2500 },
  { name: 'Sex', faturamento: 3600, anterior: 3200 },
  { name: 'Sáb', faturamento: 4200, anterior: 4000 },
  { name: 'Dom', faturamento: 1200, anterior: 1500 },
];

const appointments = [
  { id: '1', time: '14:00', client: 'Gabriel Medina', service: 'Corte + Barba Premium', barber: 'João Silva', status: 'Concluído' },
  { id: '2', time: '15:00', client: 'Ítalo Ferreira', service: 'Corte Social', barber: 'Marcos Braz', status: 'Em atendimento' },
  { id: '3', time: '16:00', client: 'Felipe Toledo', service: 'Barba Terapia Relax', barber: 'João Silva', status: 'Confirmado' },
  { id: '4', time: '16:30', client: 'Caio Ibelli', service: 'Corte + Sobrancelha', barber: 'Lucas Neto', status: 'Confirmado' },
];

const teamData = [
    { name: 'João Silva', faturamento: 12400, atendimentos: 86 },
    { name: 'Marcos Braz', faturamento: 10800, atendimentos: 72 },
    { name: 'Lucas Neto', faturamento: 9200, atendimentos: 68 },
    { name: 'André Lima', faturamento: 7500, atendimentos: 54 },
];

export default function Dashboard() {
  return (
    <PageShell>
      <div className="space-y-12">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 animate-in slide-in-from-top-4 duration-500">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
                <Badge tone="accent" variant="soft" className="px-3 py-1 font-extrabold uppercase tracking-widest text-[10px]">Unidade: Downtown Loft</Badge>
                <div className="w-1 h-1 bg-border-soft rounded-full" />
                <span className="text-xs font-bold text-text-muted">6 de Abril, 2024</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-text-primary uppercase leading-tight">
                VISÃO <span className="text-accent-primary underline underline-offset-8 decoration-accent-primary/30">OPERACIONAL</span>
            </h1>
            <p className="text-text-secondary text-sm md:text-base font-medium max-w-2xl leading-relaxed">
                Bem-vindo de volta, Alexandre. Sua barbearia está com <span className="text-accent-primary font-bold">84% de ocupação</span> hoje.
            </p>
          </div>
          <div className="flex items-center gap-3">
             <Button variant="secondary" className="group">
                Exportar <ArrowUpRight size={16} className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
             </Button>
             <Button variant="primary" className="gap-3 shadow-xl shadow-accent-primary/20 scale-105">
                <Calendar size={20} />
                Agendar Horário
             </Button>
          </div>
        </div>

        {/* KPI Hero Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 animate-in fade-in zoom-in-95 duration-700 delay-100">
          {kpiData.map((kpi, idx) => (
            <KpiCard key={idx} {...kpi} />
          ))}
        </div>

        {/* Financial and Summary Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
          <div className="lg:col-span-8">
            <LineChartCard
              title="Performande de Faturamento"
              description="Comparativo de receita diária entre a semana atual e anterior."
              data={revenueData}
              categories={["faturamento", "anterior"]}
              height={380}
            />
          </div>
          <div className="lg:col-span-4">
            <Card className="h-full bg-midnight-slate text-white border-none shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent-primary/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-accent-primary/20 transition-all duration-700" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-accent-secondary/5 rounded-full blur-3xl -ml-16 -mb-16" />

                <CardHeader className="relative z-10 border-b border-white/5">
                    <CardTitle className="text-soft-silver font-black">RESUMO FINANCEIRO</CardTitle>
                    <CardDescription className="text-soft-silver/50">PERÍODO: 1 A 6 DE ABRIL</CardDescription>
                </CardHeader>
                <CardContent className="space-y-8 pt-8 relative z-10">
                    <div className="space-y-4">
                        <div className="flex flex-col gap-1">
                            <span className="text-[10px] font-black text-soft-silver/40 uppercase tracking-widest">Lucro Líquido Estimado</span>
                            <div className="flex items-baseline gap-2">
                                <span className="text-3xl font-black text-accent-primary">R$ 35.750,00</span>
                                <Badge tone="success" variant="soft" className="bg-success/20 text-success border-none">+15%</Badge>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 pt-4">
                            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 group-hover:border-white/10 transition-all">
                                <p className="text-[10px] font-bold text-soft-silver/50 uppercase mb-1">Receita</p>
                                <p className="text-lg font-black text-white">R$ 54.2k</p>
                            </div>
                            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 group-hover:border-white/10 transition-all">
                                <p className="text-[10px] font-bold text-soft-silver/50 uppercase mb-1">Despesa</p>
                                <p className="text-lg font-black text-danger">R$ 18.4k</p>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-5 pt-4 border-t border-white/5">
                        <h4 className="text-[10px] font-black text-soft-silver/40 uppercase tracking-[0.2em]">Mix de Faturamento</h4>
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <div className="flex items-center justify-between text-xs font-bold">
                                    <span className="text-soft-silver flex items-center gap-2"><Scissors size={14} className="text-accent-primary" /> Serviços</span>
                                    <span className="text-white">78%</span>
                                </div>
                                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                                    <div className="h-full bg-accent-primary w-[78%] rounded-full shadow-[0_0_8px_rgba(212,162,76,0.4)]" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center justify-between text-xs font-bold">
                                    <span className="text-soft-silver flex items-center gap-2"><Users size={14} className="text-accent-secondary" /> Assinaturas</span>
                                    <span className="text-white">15%</span>
                                </div>
                                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                                    <div className="h-full bg-accent-secondary w-[15%] rounded-full" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center justify-between text-xs font-bold">
                                    <span className="text-soft-silver flex items-center gap-2"><Briefcase size={14} className="text-text-muted" /> Produtos</span>
                                    <span className="text-white">7%</span>
                                </div>
                                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                                    <div className="h-full bg-text-muted w-[7%] rounded-full" />
                                </div>
                            </div>
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="bg-white/5 py-4 border-none flex justify-center group/footer cursor-pointer">
                    <span className="text-[10px] font-black text-soft-silver/60 group-hover/footer:text-accent-primary transition-colors flex items-center gap-2 tracking-[0.2em]">VER DETALHAMENTO FINANCEIRO <ChevronRight size={12} /></span>
                </CardFooter>
            </Card>
          </div>
        </div>

        {/* Agenda and Team Performance */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
            <div className="lg:col-span-8 space-y-8">
                <Card className="border-none shadow-2xl bg-bg-surface overflow-visible">
                    <CardHeader className="flex flex-row items-center justify-between pb-6 border-b border-border-soft/50">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-accent-soft flex items-center justify-center text-accent-primary shadow-sm">
                                <Calendar size={24} />
                            </div>
                            <div>
                                <CardTitle className="text-xl font-black">Agenda do Dia</CardTitle>
                                <CardDescription>SÁBADO, 06 DE ABRIL</CardDescription>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm" className="font-bold text-xs uppercase tracking-widest text-text-muted hover:text-accent-primary">Ontem</Button>
                            <Button variant="secondary" size="sm" className="bg-accent-soft text-accent-primary border-none font-black text-xs uppercase tracking-widest">Hoje</Button>
                            <Button variant="ghost" size="sm" className="font-bold text-xs uppercase tracking-widest text-text-muted hover:text-accent-primary">Amanhã</Button>
                        </div>
                    </CardHeader>
                    <CardContent className="p-0 overflow-hidden">
                        <DataTable
                            columns={[
                                { header: 'Horário', accessor: 'time', className: 'font-black text-accent-primary pl-8 text-base' },
                                {
                                    header: 'Cliente',
                                    accessor: (item) => (
                                        <div className="flex flex-col">
                                            <span className="font-bold text-text-primary">{item.client}</span>
                                            <span className="text-[10px] font-bold text-accent-secondary uppercase tracking-tighter">CLIENTE VIP</span>
                                        </div>
                                    )
                                },
                                { header: 'Serviço Prestado', accessor: 'service', className: 'text-text-secondary font-medium' },
                                {
                                    header: 'Barbeiro',
                                    accessor: (item) => (
                                        <div className="flex items-center gap-2">
                                            <div className="w-6 h-6 rounded-full bg-midnight-slate flex items-center justify-center text-[10px] font-black text-accent-primary border border-white/10">{item.barber.split(' ').map(n => n[0]).join('')}</div>
                                            <span className="text-xs font-bold">{item.barber}</span>
                                        </div>
                                    )
                                },
                                {
                                    header: 'Status',
                                    accessor: (item) => (
                                        <Badge
                                            tone={
                                                item.status === 'Concluído' ? 'success' :
                                                item.status === 'Em atendimento' ? 'info' :
                                                'warning'
                                            }
                                            variant="soft"
                                            className="font-black uppercase tracking-widest text-[9px] px-3 py-1"
                                        >
                                            {item.status}
                                        </Badge>
                                    )
                                }
                            ]}
                            data={appointments}
                            rowActions={() => (
                                <div className="flex items-center gap-1 pr-4">
                                    <Button variant="ghost" size="sm" className="p-0 h-9 w-9 rounded-full hover:bg-success/10 hover:text-success transition-all" title="Concluir"><CheckCircle2 size={18} /></Button>
                                    <Button variant="ghost" size="sm" className="p-0 h-9 w-9 rounded-full hover:bg-info/10 hover:text-info transition-all" title="Iniciar"><PlayCircle size={18} /></Button>
                                    <Button variant="ghost" size="sm" className="p-0 h-9 w-9 rounded-full hover:bg-bg-card-hover transition-all" title="Opções"><MoreVertical size={18} /></Button>
                                </div>
                            )}
                        />
                    </CardContent>
                    <CardFooter className="justify-center border-t border-border-soft/50 py-4">
                        <Button variant="ghost" className="text-[10px] font-black uppercase tracking-[0.2em] text-text-muted hover:text-accent-primary gap-2">
                            Acessar Agenda Completa <ArrowUpRight size={14} />
                        </Button>
                    </CardFooter>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <InsightCard
                        title="INTELIGÊNCIA: BAIXA DEMANDA"
                        description="Identificamos baixa ocupação nas quartas-feiras entre 14h e 17h. Recomendamos liberar cupons de 20% para este período."
                        tone="info"
                        icon={Zap}
                        action={<Button variant="primary" size="sm" className="h-8 text-[10px] uppercase font-black tracking-widest px-4">Ativar Automação</Button>}
                    />
                    <InsightCard
                        title="ALERTA: ESTOQUE CRÍTICO"
                        description="A 'Pomada Matte Premium v2' está com apenas 4 unidades. O tempo médio de reposição é de 3 dias úteis."
                        tone="warning"
                        icon={Target}
                        action={<Button variant="secondary" size="sm" className="h-8 text-[10px] uppercase font-black tracking-widest px-4">Repor Agora</Button>}
                    />
                </div>
            </div>

            <div className="lg:col-span-4 space-y-8">
                <BarChartCard
                    title="Performance da Equipe"
                    description="Faturamento bruto acumulado no mês por profissional."
                    data={teamData}
                    categories={['faturamento']}
                    height={380}
                    horizontal
                />

                <Card className="border-none shadow-2xl bg-bg-card relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-accent-primary/5 rounded-full blur-2xl group-hover:bg-accent-primary/10 transition-all duration-700" />
                    <CardHeader className="pb-4">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-base font-black">Recordes & Destaques</CardTitle>
                            <Star size={18} className="text-accent-primary" />
                        </div>
                        <CardDescription>INDICADORES DE EXCELÊNCIA</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6 pt-2">
                        <div className="flex items-center gap-5 p-4 rounded-2xl bg-bg-card-hover border border-border-soft group-hover:border-accent-primary/20 transition-all duration-500">
                            <div className="w-12 h-12 rounded-xl bg-accent-primary/10 flex items-center justify-center text-accent-primary font-black text-sm shrink-0 shadow-inner">01</div>
                            <div className="flex-1 min-w-0">
                                <p className="text-[10px] font-black text-text-muted uppercase tracking-[0.15em] mb-1">Top Serviço</p>
                                <p className="text-sm font-black text-text-primary truncate">Corte + Barba Premium</p>
                                <div className="flex items-center gap-2 mt-1">
                                    <div className="flex gap-0.5">
                                        {[1,2,3,4,5].map(s => <Star key={s} size={10} fill="var(--accent-primary)" className="text-accent-primary" />)}
                                    </div>
                                    <span className="text-[10px] font-bold text-text-muted">84 Vendas</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-5 p-4 rounded-2xl bg-bg-card-hover border border-border-soft group-hover:border-accent-primary/20 transition-all duration-500">
                            <div className="w-12 h-12 rounded-xl bg-midnight-slate flex items-center justify-center text-soft-silver font-black text-sm shrink-0">02</div>
                            <div className="flex-1 min-w-0">
                                <p className="text-[10px] font-black text-text-muted uppercase tracking-[0.15em] mb-1">Horário de Pico</p>
                                <p className="text-sm font-black text-text-primary truncate">Sexta-feira, 18:00h</p>
                                <p className="text-[10px] font-bold text-success mt-1 uppercase">95% de Ocupação Média</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-5 p-4 rounded-2xl bg-bg-card-hover border border-border-soft group-hover:border-accent-primary/20 transition-all duration-500">
                            <div className="w-12 h-12 rounded-xl bg-midnight-slate flex items-center justify-center text-soft-silver font-black text-sm shrink-0">03</div>
                            <div className="flex-1 min-w-0">
                                <p className="text-[10px] font-black text-text-muted uppercase tracking-[0.15em] mb-1">Melhor Cliente</p>
                                <p className="text-sm font-black text-text-primary truncate">Carlos Alberto Santos</p>
                                <p className="text-[10px] font-bold text-accent-primary mt-1 uppercase">Membro VIP Diamond</p>
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="bg-bg-card-hover/50 py-4 justify-center border-t border-border-soft/50">
                        <Button variant="ghost" className="text-[10px] font-black uppercase tracking-[0.2em] text-accent-primary hover:bg-transparent">Acessar Hub de Inteligência <ChevronRight size={14} /></Button>
                    </CardFooter>
                </Card>
            </div>
        </div>
      </div>
    </PageShell>
  );
}
