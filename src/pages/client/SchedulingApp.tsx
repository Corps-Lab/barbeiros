import { useState } from "react";
import {
  Calendar,
  Clock,
  Scissors,
  User,
  CheckCircle2,
  ChevronRight,
  Star,
  MapPin,
  ArrowLeft,
  Info,
  Smartphone,
  ShieldCheck,
  CreditCard,
  MessageCircle
} from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import { cn } from "../../lib/utils";

const services = [
  { id: '1', name: 'Corte Social', price: 'R$ 55,00', duration: '40 min', description: 'Corte clássico com acabamento na máquina e tesoura.' },
  { id: '2', name: 'Barba Terapia', price: 'R$ 45,00', duration: '30 min', description: 'Tratamento com toalha quente, óleos essenciais e massagem.' },
  { id: '3', name: 'Combo: Corte + Barba', price: 'R$ 90,00', duration: '60 min', description: 'Nossa experiência completa premium.' },
  { id: '4', name: 'Sobrancelha', price: 'R$ 20,00', duration: '15 min', description: 'Acabamento preciso na navalha.' },
];

const barbers = [
  { id: '1', name: 'João Silva', rating: 4.9, avatar: 'JS', special: 'Especialista em Degradê' },
  { id: '2', name: 'Marcos Braz', rating: 4.8, avatar: 'MB', special: 'Mestre da Navalha' },
  { id: '3', name: 'Lucas Neto', rating: 4.9, avatar: 'LN', special: 'Design de Barba' },
];

const timeSlots = [
  '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'
];

export default function SchedulingApp() {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [selectedBarber, setSelectedBarber] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const renderHeader = () => (
    <div className="sticky top-0 bg-bg-surface/80 backdrop-blur-md border-b border-border-soft p-6 z-10 flex items-center justify-between shadow-sm">
        {step > 1 ? (
            <Button variant="ghost" size="sm" onClick={() => setStep(step - 1)} className="p-0 h-11 w-11 rounded-2xl bg-bg-card-hover text-text-muted hover:text-accent-primary transition-all">
                <ArrowLeft size={22} />
            </Button>
        ) : (
            <div className="w-11 h-11 rounded-2xl bg-accent-primary flex items-center justify-center shadow-lg shadow-accent-primary/20 rotate-3">
                <Scissors size={24} className="text-text-inverse" />
            </div>
        )}
        <div className="text-center">
            <h1 className="text-lg font-black text-text-primary tracking-tighter uppercase leading-none">Downtown Loft</h1>
            <p className="text-[10px] text-text-muted font-bold flex items-center justify-center gap-1 mt-1 opacity-70 uppercase tracking-widest">
                <MapPin size={10} className="text-accent-primary" /> Jardim Paulista, SP
            </p>
        </div>
        <div className="w-11 h-11 flex items-center justify-center rounded-2xl bg-bg-card-hover border border-border-soft">
            <Badge tone="accent" variant="soft" className="h-6 w-6 p-0 rounded-full flex items-center justify-center text-[10px] font-black">{step}</Badge>
        </div>
    </div>
  );

  const renderServiceStep = () => (
    <div className="p-6 space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
        <div className="space-y-2">
            <div className="flex items-center gap-2">
                <div className="w-1 h-1 bg-accent-primary rounded-full" />
                <span className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em]">Passo 1 de 3</span>
            </div>
            <h2 className="text-3xl font-black text-text-primary uppercase tracking-tighter leading-tight">ESCOLHA O <br/><span className="text-accent-primary">SERVIÇO</span></h2>
            <p className="text-sm font-medium text-text-secondary opacity-80 leading-relaxed">Selecione uma das nossas experiências premium abaixo para iniciar seu agendamento.</p>
        </div>

        <div className="space-y-4">
            {services.map((service) => (
                <div
                    key={service.id}
                    onClick={() => {
                        setSelectedService(service.id);
                        setStep(2);
                    }}
                    className={cn(
                        "p-5 rounded-[24px] border transition-all duration-500 cursor-pointer flex items-center justify-between group overflow-hidden relative",
                        selectedService === service.id
                            ? "bg-midnight-slate border-accent-primary/30 text-white shadow-2xl scale-[1.02]"
                            : "bg-bg-card border-border-soft hover:border-accent-primary/30 hover:shadow-xl hover:scale-[1.01]"
                    )}
                >
                    {selectedService === service.id && (
                        <div className="absolute top-0 right-0 w-24 h-24 bg-accent-primary/5 rounded-full blur-2xl -mr-8 -mt-8" />
                    )}
                    <div className="flex flex-col flex-1 min-w-0 pr-4">
                        <span className={cn(
                            "font-black text-lg tracking-tight transition-colors duration-300 uppercase",
                            selectedService === service.id ? "text-accent-primary" : "text-text-primary group-hover:text-accent-primary"
                        )}>{service.name}</span>
                        <p className={cn(
                            "text-[10px] font-bold line-clamp-1 mt-1 opacity-60 uppercase tracking-widest",
                            selectedService === service.id ? "text-soft-silver" : "text-text-muted"
                        )}>{service.description}</p>
                        <div className="flex items-center gap-3 mt-4">
                            <Badge
                                variant="soft"
                                className={cn(
                                    "px-3 py-1 font-black text-[9px] uppercase tracking-widest border-none",
                                    selectedService === service.id ? "bg-accent-primary text-text-inverse" : "bg-bg-card-hover text-text-muted group-hover:bg-accent-soft group-hover:text-accent-primary"
                                )}
                            >
                                <Clock size={10} className="mr-1.5" /> {service.duration}
                            </Badge>
                            <span className={cn(
                                "text-sm font-black transition-colors duration-300",
                                selectedService === service.id ? "text-white" : "text-text-primary group-hover:text-accent-primary"
                            )}>{service.price}</span>
                        </div>
                    </div>
                    <div className={cn(
                        "w-10 h-10 rounded-2xl flex items-center justify-center transition-all duration-500 shrink-0 border",
                        selectedService === service.id
                            ? "bg-accent-primary border-accent-primary shadow-lg shadow-accent-primary/20"
                            : "bg-bg-card-hover border-border-soft text-text-muted group-hover:bg-accent-soft group-hover:text-accent-primary group-hover:border-accent-primary/20"
                    )}>
                        <ChevronRight size={20} className={cn("transition-transform duration-500", selectedService === service.id && "translate-x-0.5")} />
                    </div>
                </div>
            ))}
        </div>

        <Card className="bg-bg-card-hover border-dashed border-border-primary/20 rounded-[24px]">
            <CardContent className="p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent-soft flex items-center justify-center text-accent-primary shrink-0 border border-accent-primary/10">
                    <Info size={20} />
                </div>
                <div className="space-y-1">
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-text-primary">Nota sobre Valores</h4>
                    <p className="text-[10px] text-text-muted font-bold leading-relaxed uppercase opacity-70">
                        Preços e disponibilidades podem variar de acordo com o profissional e unidade selecionada. Taxas de cancelamento podem se aplicar conforme nossa política.
                    </p>
                </div>
            </CardContent>
        </Card>
    </div>
  );

  const renderBarberStep = () => (
    <div className="p-6 space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
        <div className="space-y-2">
            <div className="flex items-center gap-2">
                <div className="w-1 h-1 bg-accent-primary rounded-full" />
                <span className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em]">Passo 2 de 3</span>
            </div>
            <h2 className="text-3xl font-black text-text-primary uppercase tracking-tighter leading-tight">QUEM VAI <br/><span className="text-accent-primary">ATENDER VOCÊ?</span></h2>
            <p className="text-sm font-medium text-text-secondary opacity-80">Selecione seu profissional de confiança.</p>
        </div>

        <div className="grid grid-cols-1 gap-4">
            {barbers.map((barber) => (
                <div
                    key={barber.id}
                    onClick={() => {
                        setSelectedBarber(barber.id);
                        setStep(3);
                    }}
                    className={cn(
                        "p-5 rounded-[24px] border transition-all duration-500 cursor-pointer flex items-center gap-5 group overflow-hidden relative",
                        selectedBarber === barber.id
                            ? "bg-midnight-slate border-accent-primary/30 text-white shadow-2xl scale-[1.02]"
                            : "bg-bg-card border-border-soft hover:border-accent-primary/30 hover:shadow-xl hover:scale-[1.01]"
                    )}
                >
                    <div className={cn(
                        "w-16 h-16 rounded-[20px] flex items-center justify-center text-xl font-black shadow-inner transition-transform duration-500 group-hover:scale-110 shrink-0",
                        selectedBarber === barber.id ? "bg-accent-primary text-text-inverse" : "bg-midnight-slate text-accent-primary"
                    )}>
                        {barber.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                        <span className={cn(
                            "font-black text-lg tracking-tight uppercase block truncate",
                            selectedBarber === barber.id ? "text-white" : "text-text-primary group-hover:text-accent-primary"
                        )}>{barber.name}</span>
                        <p className={cn(
                            "text-[10px] font-bold uppercase tracking-widest opacity-60 mb-2 truncate",
                            selectedBarber === barber.id ? "text-soft-silver" : "text-text-muted"
                        )}>{barber.special}</p>
                        <div className="flex items-center gap-1.5">
                            <div className="flex gap-0.5">
                                {[1,2,3,4,5].map(s => <Star key={s} size={10} fill={s <= 4 ? "var(--accent-primary)" : "none"} className={cn(s <= 4 ? "text-accent-primary" : "text-text-muted")} />)}
                            </div>
                            <span className={cn(
                                "text-[10px] font-black uppercase tracking-tighter",
                                selectedBarber === barber.id ? "text-accent-primary" : "text-text-primary"
                            )}>{barber.rating}</span>
                        </div>
                    </div>
                    <ChevronRight size={18} className="text-text-muted opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-500" />
                </div>
            ))}
            <div
                onClick={() => {
                    setSelectedBarber('any');
                    setStep(3);
                }}
                className={cn(
                    "p-5 rounded-[24px] border-2 border-dashed transition-all duration-500 cursor-pointer flex items-center gap-5 group",
                    selectedBarber === 'any'
                        ? "bg-accent-soft border-accent-primary border-solid shadow-xl"
                        : "bg-bg-card-hover border-border-primary hover:border-accent-primary/30"
                )}
            >
                <div className="w-16 h-16 rounded-[20px] bg-bg-card-hover border-2 border-dashed border-border-primary flex items-center justify-center text-text-muted shrink-0 group-hover:bg-accent-soft group-hover:text-accent-primary group-hover:border-accent-primary/30 transition-all">
                    <User size={28} />
                </div>
                <div className="flex-1">
                    <span className="font-black text-lg text-text-primary uppercase tracking-tight group-hover:text-accent-primary transition-colors">Qualquer Especialista</span>
                    <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest opacity-70">HORÁRIO MAIS PRÓXIMO DISPONÍVEL</span>
                </div>
                <ChevronRight size={18} className="text-text-muted opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-500" />
            </div>
        </div>
    </div>
  );

  const renderDateTimeStep = () => (
    <div className="p-6 space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
        <div className="space-y-2">
            <div className="flex items-center gap-2">
                <div className="w-1 h-1 bg-accent-primary rounded-full" />
                <span className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em]">Passo 3 de 3</span>
            </div>
            <h2 className="text-3xl font-black text-text-primary uppercase tracking-tighter leading-tight">QUANDO <br/><span className="text-accent-primary">NOS VEMOS?</span></h2>
            <p className="text-sm font-medium text-text-secondary opacity-80 leading-relaxed">Selecione a data e o melhor horário para seu atendimento.</p>
        </div>

        <div className="space-y-8">
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-none snap-x">
                {['Hoje', 'Amanhã', 'Qua, 08', 'Qui, 09', 'Sex, 10', 'Sáb, 11'].map((day, i) => (
                    <div
                        key={i}
                        onClick={() => setSelectedDate(day)}
                        className={cn(
                            "min-w-[96px] h-[104px] rounded-[28px] border-2 flex flex-col items-center justify-center transition-all duration-500 cursor-pointer shrink-0 snap-center shadow-sm",
                            selectedDate === day
                                ? "bg-midnight-slate border-accent-primary text-accent-primary shadow-xl scale-110 z-10"
                                : "bg-bg-card border-border-soft text-text-secondary hover:border-accent-primary/20 hover:scale-105"
                        )}
                    >
                        <span className={cn("text-[10px] font-black uppercase tracking-widest mb-1", selectedDate === day ? "text-accent-primary/70" : "text-text-muted")}>{day.split(',')[0]}</span>
                        <span className={cn("text-2xl font-black tracking-tighter", selectedDate === day ? "text-white" : "text-text-primary")}>{day.includes(',') ? day.split(',')[1] : (i === 0 ? '06' : '07')}</span>
                        {selectedDate === day && <div className="mt-2 w-1 h-1 bg-accent-primary rounded-full animate-bounce" />}
                    </div>
                ))}
            </div>

            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h4 className="text-[10px] font-black text-text-muted uppercase tracking-[0.3em]">Horários Disponíveis</h4>
                    <Badge tone="info" variant="soft" className="px-2 py-0.5 text-[8px] font-black border-none uppercase">Fuso Horário: SP (GMT-3)</Badge>
                </div>
                <div className="grid grid-cols-3 gap-3">
                    {timeSlots.map((time) => (
                        <div
                            key={time}
                            onClick={() => setSelectedTime(time)}
                            className={cn(
                                "py-4 rounded-2xl border-2 text-center text-sm font-black transition-all duration-300 cursor-pointer relative overflow-hidden group",
                                selectedTime === time
                                    ? "bg-accent-primary border-accent-primary text-text-inverse shadow-lg shadow-accent-primary/20 scale-105"
                                    : "bg-bg-card border-border-soft text-text-secondary hover:bg-bg-card-hover hover:border-accent-primary/20 hover:text-text-primary"
                            )}
                        >
                            {time}
                            {selectedTime === time && (
                                <div className="absolute top-0 right-0 w-8 h-8 bg-white/10 rounded-full blur-xl -mr-4 -mt-4 animate-pulse" />
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>

        <div className="pt-8 relative z-10">
            <Button
                disabled={!selectedDate || !selectedTime}
                className={cn(
                    "w-full h-16 rounded-[24px] text-base font-black uppercase tracking-[0.2em] shadow-2xl transition-all duration-500 active:scale-95 group",
                    (!selectedDate || !selectedTime) ? "opacity-50 grayscale" : "bg-accent-primary hover:bg-accent-secondary"
                )}
                onClick={() => setStep(4)}
            >
                Confirmar Agendamento <ChevronRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <p className="text-center text-[10px] font-bold text-text-muted uppercase tracking-widest mt-6 opacity-60">Ambiente seguro & Criptografado <ShieldCheck size={10} className="inline ml-1 text-success" /></p>
        </div>
    </div>
  );

  const renderSuccess = () => (
    <div className="p-6 flex flex-col items-center justify-center text-center h-[75vh] space-y-10 animate-in zoom-in-95 duration-700">
        <div className="w-32 h-32 rounded-[40px] bg-success/10 flex items-center justify-center text-success relative border border-success/20 rotate-12 group hover:rotate-0 transition-transform duration-700">
            <div className="absolute inset-0 rounded-[40px] animate-ping bg-success/10 duration-1000" />
            <CheckCircle2 size={64} className="animate-bounce-slow" />
        </div>
        <div className="space-y-3">
            <h2 className="text-4xl font-black text-text-primary tracking-tighter uppercase leading-none italic">SENSACIONAL!</h2>
            <p className="text-sm font-semibold text-text-muted px-6 uppercase tracking-tight opacity-70 leading-relaxed">
                Seu horário está garantido. Nossa equipe já está preparada para te receber em nossa unidade.
            </p>
        </div>

        <Card className="w-full bg-midnight-slate border-none shadow-2xl rounded-[32px] overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-success/10 rounded-full blur-2xl -mr-12 -mt-12" />
            <CardHeader className="bg-white/5 py-4 border-none text-center">
                <CardTitle className="text-[10px] font-black text-accent-primary tracking-[0.3em] uppercase">Voucher Digital de Atendimento</CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-6 text-white text-left relative z-10">
                <div className="flex justify-between items-center border-b border-white/5 pb-4 group-hover:border-accent-primary/20 transition-colors">
                    <span className="text-[10px] font-black text-soft-silver/40 uppercase tracking-widest">Experiência</span>
                    <span className="text-sm font-black text-white uppercase tracking-tight">Combo: Corte + Barba</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/5 pb-4 group-hover:border-accent-primary/20 transition-colors">
                    <span className="text-[10px] font-black text-soft-silver/40 uppercase tracking-widest">Especialista</span>
                    <span className="text-sm font-black text-white uppercase tracking-tight">João Silva</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <span className="text-[10px] font-black text-soft-silver/40 uppercase tracking-widest">Data</span>
                        <p className="text-sm font-black text-accent-primary uppercase tracking-tight">Hoje, 06 Abr</p>
                    </div>
                    <div className="space-y-1 text-right">
                        <span className="text-[10px] font-black text-soft-silver/40 uppercase tracking-widest">Início</span>
                        <p className="text-sm font-black text-accent-primary uppercase tracking-tight">15:00h</p>
                    </div>
                </div>
            </CardContent>
            <CardFooter className="bg-white/5 py-6 border-none flex flex-col gap-4">
                <div className="w-full h-12 border-2 border-dashed border-white/10 rounded-xl flex items-center justify-center font-black text-xs text-soft-silver/60 tracking-[0.2em] uppercase px-4">
                    Ref: #BRB-2024-X491
                </div>
            </CardFooter>
        </Card>

        <div className="w-full space-y-3">
            <Button variant="secondary" className="w-full h-14 rounded-2xl font-black uppercase tracking-[0.2em] text-[11px] bg-bg-card-hover border-border-primary/50" onClick={() => setStep(1)}>
                SALVAR NA AGENDA <Calendar size={16} className="ml-2" />
            </Button>
            <Button variant="ghost" className="w-full text-[10px] font-black text-text-muted uppercase tracking-[0.2em] hover:text-accent-primary" onClick={() => setStep(1)}>
                VOLTAR AO INÍCIO
            </Button>
        </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-bg-app flex justify-center sm:py-12 px-0 sm:px-4 transition-all duration-500 font-sans selection:bg-accent-primary selection:text-text-inverse">
      <div className="w-full max-w-[480px] bg-bg-surface sm:rounded-[56px] shadow-2xl sm:border-[12px] border-graphite-black relative overflow-hidden flex flex-col transition-all duration-700 animate-in fade-in zoom-in-95">
        {step < 4 && renderHeader()}

        <main className="flex-1 overflow-y-auto scrollbar-none bg-gradient-to-b from-transparent to-bg-card-hover/20">
            {step === 1 && renderServiceStep()}
            {step === 2 && renderBarberStep()}
            {step === 3 && renderDateTimeStep()}
            {step === 4 && renderSuccess()}
        </main>

        {step < 4 && (
            <div className="p-6 pb-10 bg-bg-sidebar border-t border-border-soft flex justify-around items-center shrink-0 backdrop-blur-md bg-bg-sidebar/90 relative z-20">
                <div className="flex flex-col items-center gap-1.5 text-accent-primary group cursor-pointer">
                    <div className="w-10 h-10 rounded-2xl bg-accent-soft flex items-center justify-center transition-transform group-hover:scale-110">
                        <Calendar size={22} strokeWidth={2.5} />
                    </div>
                    <span className="text-[9px] font-black uppercase tracking-widest">Reserva</span>
                </div>
                <div className="flex flex-col items-center gap-1.5 text-text-muted hover:text-text-primary group cursor-pointer transition-colors">
                    <div className="w-10 h-10 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110">
                        <Smartphone size={22} strokeWidth={2.5} />
                    </div>
                    <span className="text-[9px] font-black uppercase tracking-widest">Meu App</span>
                </div>
                <div className="flex flex-col items-center gap-1.5 text-text-muted hover:text-text-primary group cursor-pointer transition-colors">
                    <div className="w-10 h-10 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110">
                        <MessageCircle size={22} strokeWidth={2.5} />
                    </div>
                    <span className="text-[9px] font-black uppercase tracking-widest">Ajuda</span>
                </div>
                <div className="flex flex-col items-center gap-1.5 text-text-muted hover:text-text-primary group cursor-pointer transition-colors">
                    <div className="w-10 h-10 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110">
                        <CreditCard size={22} strokeWidth={2.5} />
                    </div>
                    <span className="text-[9px] font-black uppercase tracking-widest">Pagamento</span>
                </div>
            </div>
        )}
      </div>
    </div>
  );
}
