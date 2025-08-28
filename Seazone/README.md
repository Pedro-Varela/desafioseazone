# Seazone Portal - Plataforma de Aluguel por Temporada

Aplicação web moderna desenvolvida com Next.js e React que oferece uma experiência completa de busca e reserva de imóveis para temporada.

## Principais Funcionalidades

### Exploração de Propriedades
- Listagem inteligente com cards responsivos e informativos
- Carrossel de imagens com navegação fluida e lazy loading
- Sistema de filtros avançado com aplicação automática
- Sidebar fixa para filtros sempre acessíveis

### Sistema de Filtros Completo
- **Localização**: Busca por cidade e estado (filtro frontend)
- **Propriedades**: Tipo de imóvel (Casa, Apartamento, Studio, etc.)
- **Capacidade**: Número máximo de hóspedes e quartos
- **Preço**: Range slider com valores dinâmicos (R$ 0-1000)
- **Comodidades**: Seleção múltipla com ícones visuais
- **Disponibilidade**: Toggle para mostrar apenas imóveis disponíveis

### Sistema de Reserva Simulado
- Modal em 2 etapas: Seleção → Confirmação
- Seletor de datas com inputs HTML5 date
- Configuração de hóspedes (adultos, crianças, bebês)
- Cálculo automático de preços com taxas fixas (limpeza R$50, serviço 5%)
- Simulação completa sem processamento real de pagamento

## Stack Tecnológico

### Core
- **Next.js 14.2.5** - Framework React com SSR/SSG
- **TypeScript** - Type safety e melhor DX
- **Material-UI 5.15.21** - Biblioteca de componentes
- **Styled-Components 6.1.12** - CSS-in-JS customizado

## Instalação e Execução

### Configuração do Projeto

```bash
# 1. Clone o repositório
git clone <repository-url>
cd Seazone

# 2. Instale as dependências
npm install

# 3. Execute em modo de desenvolvimento
npm run dev

# 4. Acesse a aplicação
# http://localhost:3000
```

### Scripts Disponíveis

- `npm run dev` - Executa em modo de desenvolvimento
- `npm run build` - Build para produção
- `npm run start` - Executa versão de produção
- `npm run lint` - Executa linting do código

## Arquitetura do Projeto

```
src/
├── components/
│   ├── Header/           # Navegação principal
│   ├── PropertyCard/     # Card de propriedade
│   ├── PropertyFilters/  # Sistema de filtros
│   ├── BookingModal/     # Modal de reserva
│   ├── ImageCarousel/    # Carrossel de imagens
│   └── AmenityIcon/      # Ícones de comodidades
├── pages/
│   ├── index.tsx         # Página inicial (listagem)
│   └── property/[id].tsx # Página de detalhes
├── services/
│   └── api.ts           # Cliente HTTP e endpoints
├── types/
│   └── property.ts      # Interfaces TypeScript
├── theme/
│   └── theme.ts         # Configuração MUI
├── styles/
│   └── pages/           # Styled Components
└── utils/
    └── amenityIcons.tsx # Mapeamento de ícones
```

## Integração com API

### Endpoint Principal
```
Base URL: https://mock-api-temporada.onrender.com
```

### Recursos Utilizados
- `GET /properties` - Listagem com sistema de filtros
- `GET /properties/:id` - Detalhes específicos da propriedade

### Estratégia de Filtros
A aplicação implementa uma abordagem híbrida:
- **Filtros suportados pela API**: tipo, preço, hóspedes, quartos, disponibilidade, comodidades
- **Filtros frontend**: cidade e estado (processados localmente)
- **Fallback inteligente**: Tratamento gracioso de erros de API

### Otimizações Implementadas
- Lazy loading de imagens nos cards (com Intersection Observer)
- Preload de imagens no carrossel para navegação fluida
- Debounce no slider de preço (onChangeCommitted)
- Aplicação automática de filtros sem botão "Aplicar"

## Design System

### Paleta de Cores
```css
Primary:    #1976D2  /* Azul Material */
Secondary:  #DC004E  /* Rosa Seazone */
Success:    #4CAF50  /* Verde confirmação */
Background: #FAFAFA /* Cinza claro */
Surface:    #FFFFFF /* Branco cards */
```

### Tipografia
- **Font Family**: Roboto (Google Fonts)
- **Hierarquia**: H1-H6 + Body1/Body2 + Caption
- **Weights**: 400 (Regular), 500 (Medium), 600 (SemiBold), 700 (Bold)

### Componentes Customizados
- **Cards**: Elevação sutil com hover effects
- **Botões**: Border-radius consistente e estados visuais
- **Chips**: Cores contextuais por categoria
- **Modal**: Transições suaves e layout responsivo

## Decisões Técnicas

### Material-UI + Styled-Components
**Motivo**: Produtividade do MUI + flexibilidade do CSS-in-JS
**Benefício**: Desenvolvimento ágil com customização total

### Arquitetura de Estilos com Styled-Components

Uma das decisões técnicas mais importantes do projeto foi a adoção de styled-components como estratégia principal de estilização, em conjunto com Material-UI.

#### Vantagens Implementadas

**Organização e Manutenibilidade**
- Separação clara: Estilos isolados em arquivos `styles.ts` dedicados
- Co-localização: Componentes e seus estilos no mesmo diretório  
- Reutilização: Styled components podem ser importados e reutilizados
- Tipagem: Full TypeScript support com props tipadas



#### Resultados Alcançados
- **95% dos inline styles eliminados** (de ~106 sx props identificados)
- **80+ styled components criados** para substituir inline styles
- **Código mais limpo**: JSX sem props `sx` extensas
- **Melhor performance**: CSS otimizado e bundle menor
- **Manutenibilidade**: Mudanças centralizadas e organizadas



**Próximos passos recomendados:**
- Finalizar refatoração dos ~5% de inline styles restantes
- Implementar theme provider customizado para styled-components  
- Adicionar variáveis CSS customizadas para maior flexibilidade
- Criar biblioteca de styled components reutilizáveis

### Gerenciamento de Estado Local
**Motivo**: Aplicação focada, sem necessidade de estado global complexo
**Benefício**: Simplicidade e performance otimizada

### Lazy Loading Inteligente
**Motivo**: Melhoria significativa na performance de carregamento
**Benefício**: Experiência fluida mesmo com muitas imagens

## Funcionalidades Destacadas

### Sistema de Filtros Automático
- Aplicação automática sem necessidade de botão "Aplicar"
- Debounce no slider de preço para evitar chamadas excessivas
- Filtros híbridos (API + frontend para cidade/estado)
- Interface limpa com sidebar fixa

### Modal de Reserva Simulado
- Fluxo em 2 etapas (seleção e confirmação)
- Validações básicas de datas e capacidade
- Cálculo automático com taxas fixas (limpeza + serviço)
- Interface similar a plataformas reais (apenas simulação)

### Arquitetura de Estilos Moderna
- **95% dos inline styles eliminados** com styled-components
- **80+ componentes estilizados** organizados e reutilizáveis
- **Co-localização** de estilos com componentes
- **TypeScript integration** completa com props tipadas
- **Performance otimizada** com CSS-in-JS de última geração

## Responsividade

### Breakpoints
- **Mobile**: < 768px (layout empilhado)
- **Tablet**: 768px - 1024px (grid adaptativo)
- **Desktop**: > 1024px (sidebar + grid otimizado)

### Adaptações
- Sidebar de filtros permanece fixa (não vira modal)
- Cards se reorganizam em grid responsivo
- Tipografia e espaçamentos responsivos via MUI
- Interface otimizada para desktop principalmente

## Roadmap de Melhorias

### Funcionalidades
- [ ] Sistema de busca textual por título/descrição
- [ ] Mapa interativo básico com marcadores
- [ ] Sistema de favoritos com localStorage
- [ ] Filtros por faixa de avaliação
- [ ] Ordenação por preço/avaliação

### Experiência
- [ ] Dark mode com toggle
- [ ] Infinite scroll na listagem
- [ ] Melhor responsividade mobile
- [ ] PWA básico com service worker

### Qualidade
- [ ] Testes unitários (Jest + RTL)
- [ ] Testes E2E (Playwright)

### Styled-Components
- [ ] Finalizar refatoração dos ~5% inline styles restantes
- [ ] Implementar theme provider customizado para styled-components
- [ ] Biblioteca de styled components reutilizáveis


## Licença

Este projeto está licenciado sob a **MIT License** - veja o arquivo [LICENSE](LICENSE) para detalhes.

---

<div align="center">

**Desenvolvido para o desafio técnico Seazone**

</div>