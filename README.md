# BarberERP Premium - SaaS Multiempresa

ERP Premium multiempresa para barbearias com app/PWA de agendamento personalizado.

## Direção Visual

Este projeto foi construído seguindo uma estética **Premium SaaS**, focada em:
- Sofisticação e Performance
- Gestão Operacional e Inteligência de Negócio
- Estética Masculina Refinada (Graphite Black & Amber Gold)
- Suporte nativo a Dark/Light Mode com design tokens centralizados.

## Principais Módulos

### 1. Dashboard Operacional (ERP)
Visão consolidada da operação diária:
- **KPIs Hero**: Faturamento hoje, ocupação, ticket médio e novos VIPs.
- **Agenda Dinâmica**: Tabela interativa com status (Confirmado, Em atendimento, Concluído).
- **Resumo Financeiro**: Análise de mix de faturamento (Serviços vs Assinaturas vs Produtos).

### 2. Hub de Inteligência (BI)
Central de análise de dados para escala do negócio:
- **Performance de Equipe**: Rankings e produtividade por profissional.
- **Horários de Pico**: Heatmap (mapa de calor) para otimização de escala.
- **Insights AI**: Alertas inteligentes sobre retenção de clientes e estoque crítico.
- **Metas Estratégicas**: Acompanhamento de progresso mensal.

### 3. Painel Master (SaaS)
Gestão de múltiplos tenants/unidades:
- **Provisionamento**: Fluxo para ativação de novas unidades.
- **Monitoramento Global**: Receita Recorrente (MRR), Churn e Integridade da Rede (Uptime).
- **Controle de Assinaturas**: Gestão de planos Enterprise/Professional/Basic.

### 4. App/PWA do Cliente
Interface mobile-first para agendamento:
- **Catálogo de Serviços**: Escolha rápida de cortes, barba e terapias.
- **Seleção de Profissional**: Visualização de disponibilidade em tempo real.
- **Agendamento em 3 Passos**: Experiência fluida e otimizada.

## Stack Tecnológica

- **Frontend**: React + TypeScript + Vite
- **Estilização**: Tailwind CSS (Design Tokens Customizados)
- **Componentes UI**: Radix UI + Lucide Icons + Framer Motion
- **Gráficos**: Recharts
- **Testes/Verificação**: Playwright

## Como Rodar

1. Instale as dependências:
   ```bash
   npm install
   ```

2. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

3. Para gerar o build de produção:
   ```bash
   npm run build
   ```

---
Desenvolvido com foco em **alta percepção de valor** e **maturidade de mercado**.
