import {
  Users,
  Calendar,
  DollarSign,
  Clock,
  Star,
  BrainCircuit,
  BarChart3,
  Activity,
  Target,
  Zap,
  ShoppingBag,
  Award,
  ChevronRight,
  TrendingUp,
  TrendingDown
} from "lucide-react";
import { PageShell } from "../components/layout/PageShell";
import { KpiCard } from "../components/ui/KpiCard";
import { LineChartCard } from "../components/charts/LineChartCard";
import { PieChartCard } from "../components/charts/PieChartCard";
import { HeatmapCard } from "../components/charts/HeatmapCard";
import { InsightCard } from "../components/ui/InsightCard";
import { Button } from "../components/ui/Button";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "../components/ui/Card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../components/ui/Tabs";
import { Badge } from "../components/ui/Badge";

const overviewKpis = [
  { label: "Receita Líquida", value: "R$ 158.400,00", delta: 14, icon: DollarSign, tone: 'accent' as const },
  { label: "Atendimentos", value: "1.240", delta: 8, icon: Calendar },
  { label: "Ticket Médio", value: "R$ 128,00", delta: 5, icon: Star },
  { label: "Clientes Novos", value: "86", delta: 12, icon: Users },
  { label: "Taxa Retorno", value: "68%", delta: 2, icon: Activity },
];

const distributionData = [
  { name: 'Serviços', value: 75 },
  { name: 'Produtos', value: 15 },
  { name: 'Assinaturas', value: 10 },
];

const heatmapMatrix = [
    [0, 0, 2, 4, 8, 10, 0], // 09:00
    [2, 3, 4, 6, 9, 10, 2], // 10:00
    [4, 4, 5, 7, 10, 10, 4], // 11:00
    [3, 3, 4, 5, 8, 10, 3], // 12:00
    [5, 6, 7, 8, 10, 10, 5], // 14:00
    [6, 7, 8, 9, 10, 10, 6], // 15:00
    [7, 8, 9, 10, 10, 10, 7], // 16:00
    [8, 9, 10, 10, 10, 10, 8], // 17:00
    [9, 10, 10, 10, 10, 10, 9], // 18:00
    [4, 5, 6, 7, 8, 0, 4], // 19:00
];

export default function Intelligence() {
  return (
    <PageShell>
      <div className="space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="flex items-start gap-6">
            <div className="w-16 h-16 rounded-[24px] bg-midnight-slate flex items-center justify-center text-accent-primary shadow-2xl border border-white/5 shrink-0 rotate-6 group hover:rotate-0 transition-transform duration-500">
              <BrainCircuit size={36} />
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge tone="accent" variant="soft" className="font-black text-[9px] px-3 py-1 uppercase tracking-widest bg-accent-primary/10 text-accent-primary border-none animate-pulse">AI ATIVA</Badge>
                <div className="w-1 h-1 bg-border-soft rounded-full" />
                <span className="text-xs font-bold text-text-muted">Análise de Dados v2.4</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-text-primary uppercase leading-tight">
                BUSINESS <span className="text-accent-primary underline underline-offset-8 decoration-accent-primary/30">INTELLIGENCE</span>
              </h1>
              <p className="text-text-secondary text-sm md:text-base font-medium max-w-2xl leading-relaxed">
                Transformamos seus dados brutos em decisões estratégicas para escalar sua barbearia.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-bg-card border border-border-soft p-1.5 rounded-2xl shadow-xl">
             <Button variant="ghost" size="sm" className="bg-bg-card-hover font-black text-[10px] uppercase tracking-widest px-6 h-10">Mês Atual</Button>
             <Button variant="ghost" size="sm" className="font-bold text-[10px] uppercase tracking-widest px-6 h-10 text-text-muted">Trimestre</Button>
             <Button variant="ghost" size="sm" className="font-bold text-[10px] uppercase tracking-widest px-6 h-10 text-text-muted">Semestre</Button>
          </div>
        </div>

        <Tabs defaultValue="overview" className="space-y-12">
          <div className="overflow-x-auto pb-4 scrollbar-none border-b border-border-soft/50">
            <TabsList className="bg-transparent border-none h-14 w-full justify-start gap-4">
              {[
                { val: 'overview', icon: BarChart3, label: 'Visão Geral' },
                { val: 'team', icon: Users, label: 'Equipe' },
                { val: 'occupation', icon: Clock, label: 'Ocupação' },
                { val: 'peak', icon: Activity, label: 'Horários de Pico' },
                { val: 'subscriptions', icon: Award, label: 'Assinaturas' },
                { val: 'stock', icon: ShoppingBag, label: 'Estoque' },
                { val: 'insights', icon: Zap, label: 'Insights AI' },
              ].map((tab) => (
                <TabsTrigger
                    key={tab.val}
                    value={tab.val}
                    className="gap-3 px-6 h-full bg-bg-card border border-border-soft rounded-xl font-black text-[10px] uppercase tracking-widest data-[state=active]:bg-midnight-slate data-[state=active]:text-accent-primary data-[state=active]:border-accent-primary/30 shadow-sm transition-all duration-300 whitespace-nowrap"
                >
                    <tab.icon size={16} /> {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          <TabsContent value="overview" className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {overviewKpis.map((kpi, idx) => (
                <KpiCard key={idx} {...kpi} />
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8">
                <LineChartCard
                  title="Crescimento de Receita Bruta"
                  description="Análise evolutiva mensal comparada às metas estabelecidas."
                  data={[
                    { name: 'Jan', faturamento: 125000, meta: 120000 },
                    { name: 'Fev', faturamento: 132000, meta: 125000 },
                    { name: 'Mar', faturamento: 128000, meta: 130000 },
                    { name: 'Abr', faturamento: 145000, meta: 135000 },
                    { name: 'Mai', faturamento: 152000, meta: 140000 },
                    { name: 'Jun', faturamento: 158400, meta: 150000 },
                  ]}
                  categories={['faturamento', 'meta']}
                  height={400}
                />
              </div>
              <div className="lg:col-span-4">
                <PieChartCard
                  title="Mix de Categorias"
                  description="Representatividade por centro de lucro."
                  data={distributionData}
                  height={400}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Card className="border-none shadow-2xl overflow-hidden relative group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-accent-primary/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-accent-primary/10 transition-all duration-700" />
                    <CardHeader className="pb-8">
                        <CardTitle className="text-base font-black tracking-[0.1em]">Retenção de Clientes</CardTitle>
                        <CardDescription>NOIVOS VS RECORRENTES</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-8">
                        <div className="flex items-center justify-between">
                            <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                    <span className="text-3xl font-black text-text-primary tracking-tighter">84%</span>
                                    <TrendingUp size={16} className="text-success" />
                                </div>
                                <p className="text-[10px] font-black text-text-muted uppercase tracking-widest">Recorrência Média</p>
                            </div>
                            <div className="space-y-1 text-right">
                                <div className="flex items-center gap-2 justify-end">
                                    <span className="text-3xl font-black text-accent-primary tracking-tighter">16%</span>
                                </div>
                                <p className="text-[10px] font-black text-text-muted uppercase tracking-widest">Taxa Adição Novos</p>
                            </div>
                        </div>
                        <div className="w-full h-4 bg-bg-card-hover rounded-full overflow-hidden flex p-1 border border-border-soft">
                            <div className="h-full bg-accent-primary w-[84%] rounded-full shadow-[0_0_8px_rgba(212,162,76,0.3)] transition-all duration-1000" />
                            <div className="h-full bg-accent-secondary w-[16%] rounded-full ml-1 transition-all duration-1000 delay-300" />
                        </div>
                        <div className="p-4 rounded-2xl bg-success/5 border border-success/10 flex items-start gap-3">
                            <Zap size={18} className="text-success shrink-0" />
                            <p className="text-xs font-medium text-text-secondary leading-relaxed">
                                <span className="font-black text-text-primary">Insight AI:</span> Sua base de clientes é extremamente fiel. Recomendamos lançar campanha para atrair novos clientes via indicação premiada.
                            </p>
                        </div>
                    </CardContent>
                </Card>

                <div className="space-y-8">
                    <InsightCard
                        title="TICKET MÉDIO EM ALTA"
                        description="Houve um crescimento de 5.2% no ticket médio devido à aceitação do 'Plano VIP Diamond'. Mantendo este ritmo, sua receita anual crescerá R$ 42k adicionais."
                        tone="success"
                        icon={TrendingUp}
                    />
                    <InsightCard
                        title="ALERTA DE CHURN"
                        description="Observamos que 12 clientes do plano básico não agendam há mais de 45 dias. Risco de perda iminente detectado."
                        tone="danger"
                        icon={TrendingDown}
                        action={<Button variant="danger" size="sm" className="h-8 text-[9px] uppercase font-black px-6 tracking-widest">Enviar Cupom Reativação</Button>}
                    />
                </div>

                <Card className="bg-midnight-slate text-white border-none shadow-2xl relative overflow-hidden flex flex-col group">
                    <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                    <CardContent className="p-8 flex flex-col h-full justify-between relative z-10">
                        <div>
                            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-accent-primary mb-6 rotate-12 group-hover:rotate-0 transition-transform duration-500 shadow-xl">
                                <Target size={24} />
                            </div>
                            <h3 className="text-2xl font-black mb-2 tracking-tighter uppercase leading-none">META DE <br/>JUNHO</h3>
                            <p className="text-sm text-soft-silver font-medium opacity-60">Status: Próximo ao objetivo final.</p>
                        </div>
                        <div className="space-y-4">
                            <div className="flex justify-between items-end">
                                <div className="space-y-1">
                                    <p className="text-xs font-black text-soft-silver/40 uppercase tracking-widest">Receita Atual</p>
                                    <p className="text-2xl font-black text-accent-primary tracking-tighter">R$ 158.4k</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs font-black text-soft-silver/40 uppercase tracking-widest">Objetivo</p>
                                    <p className="text-lg font-bold text-soft-silver tracking-tighter opacity-80">R$ 172k</p>
                                </div>
                            </div>
                            <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden p-0.5 border border-white/5 shadow-inner">
                                <div className="h-full bg-gradient-to-r from-accent-primary to-accent-secondary w-[92%] rounded-full shadow-[0_0_15px_rgba(212,162,76,0.6)] transition-all duration-1000 ease-out" />
                            </div>
                            <div className="flex items-center justify-between">
                                <Badge tone="accent" variant="soft" className="bg-accent-primary/20 text-accent-primary font-black border-none text-[10px]">92% CONCLUÍDO</Badge>
                                <span className="text-[10px] font-black text-soft-silver/40 tracking-[0.2em] uppercase">FALTAM R$ 13.6k</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
          </TabsContent>

          <TabsContent value="peak" className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
                <HeatmapCard
                    title="Intensidade de Atendimentos"
                    subtitle="MAPEAMENTO DE CALOR POR DIA DA SEMANA E FAIXA HORÁRIA"
                    xLabels={['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom']}
                    yLabels={['09h', '10h', '11h', '12h', '14h', '15h', '16h', '17h', '18h', '19h']}
                    matrix={heatmapMatrix}
                    maxVal={10}
                />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <Card className="border-none shadow-2xl bg-bg-card group overflow-hidden">
                        <CardHeader className="pb-8 border-b border-border-soft/50">
                            <CardTitle className="text-base font-black tracking-[0.1em]">Análise AI: Otimização de Escala</CardTitle>
                            <CardDescription>RECOMENDAÇÕES ESTRATÉGICAS</CardDescription>
                        </CardHeader>
                        <CardContent className="p-8 space-y-6">
                            <p className="text-sm text-text-secondary leading-relaxed font-medium">
                                Detectamos uma sobrecarga sistemática entre <span className="font-black text-text-primary underline decoration-accent-primary/30 decoration-2">16:00 e 18:00h</span> às Sextas e Sábados. Atualmente você perde em média <span className="text-danger font-black">2.4 agendamentos</span> por dia neste período por falta de horários.
                            </p>
                            <div className="p-6 rounded-2xl bg-accent-soft border border-accent-primary/20 flex items-start gap-4 transition-all duration-500 hover:scale-[1.02] cursor-default">
                                <div className="w-12 h-12 rounded-xl bg-accent-primary flex items-center justify-center text-white shrink-0 shadow-lg shadow-accent-primary/30">
                                    <Zap size={24} />
                                </div>
                                <div className="space-y-1">
                                    <h4 className="text-sm font-black text-text-primary uppercase tracking-tight">Oportunidade de Receita</h4>
                                    <p className="text-xs text-text-secondary leading-relaxed font-medium">
                                        Adicionar um barbeiro temporário apenas neste turno pode incrementar seu faturamento mensal em <span className="text-accent-primary font-black">R$ 8.400,00</span> com baixo custo fixo.
                                    </p>
                                </div>
                            </div>
                            <Button className="w-full h-12 uppercase font-black text-[10px] tracking-[0.2em] group">
                                APLICAR PLANO DE OTIMIZAÇÃO <ChevronRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </CardContent>
                    </Card>

                    <Card className="border-none shadow-2xl bg-midnight-slate text-white group overflow-hidden">
                        <CardHeader className="pb-8 border-b border-white/5">
                            <CardTitle className="text-base font-black tracking-[0.1em] text-soft-silver">Eficiência Operacional</CardTitle>
                            <CardDescription className="text-soft-silver/40">TEMPO MÉDIO POR SERVIÇO</CardDescription>
                        </CardHeader>
                        <CardContent className="p-12 flex items-center justify-center relative">
                            <div className="absolute inset-0 bg-accent-primary/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                            <div className="text-center space-y-4 relative z-10">
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black text-soft-silver/40 uppercase tracking-[0.3em] mb-2">Performance Geral</p>
                                    <p className="text-7xl font-black text-accent-primary tracking-tighter">42<span className="text-2xl ml-2">min</span></p>
                                </div>
                                <p className="text-sm text-soft-silver font-medium opacity-60">Sua média está 3min abaixo da média do mercado (Excelente)</p>

                                <div className="mt-12 flex items-center gap-8 justify-center">
                                    <div className="text-center group/metric cursor-default">
                                        <p className="text-2xl font-black text-white group-hover:text-accent-primary transition-colors">35m</p>
                                        <p className="text-[9px] font-black text-soft-silver/40 uppercase tracking-widest mt-1">Corte</p>
                                    </div>
                                    <div className="w-[1px] h-10 bg-white/5" />
                                    <div className="text-center group/metric cursor-default">
                                        <p className="text-2xl font-black text-white group-hover:text-accent-secondary transition-colors">25m</p>
                                        <p className="text-[9px] font-black text-soft-silver/40 uppercase tracking-widest mt-1">Barba</p>
                                    </div>
                                    <div className="w-[1px] h-10 bg-white/5" />
                                    <div className="text-center group/metric cursor-default">
                                        <p className="text-2xl font-black text-white group-hover:text-chart-blue transition-colors">60m</p>
                                        <p className="text-[9px] font-black text-soft-silver/40 uppercase tracking-widest mt-1">Combo</p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="bg-white/5 py-4 border-none justify-center">
                            <span className="text-[10px] font-black text-soft-silver/40 uppercase tracking-[0.2em] flex items-center gap-2">Monitoramento de produtividade em tempo real <Activity size={12} className="text-success" /></span>
                        </CardFooter>
                    </Card>
                </div>
          </TabsContent>
        </Tabs>
      </div>
    </PageShell>
  );
}
