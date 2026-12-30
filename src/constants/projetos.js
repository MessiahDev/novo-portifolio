export const PROJETOS = [
    {
        nome: "Kyros — Sistema Financeiro Contábil Corporativo",
        periodo: "2025 — 2026",
        imagem: "/financeiro-dashboard.webp",
        descricao: "Plataforma financeira corporativa desenvolvida em arquitetura full stack, com motor contábil baseado em partidas dobradas, processamento orientado a eventos, conciliação bancária, folha de pagamento e controle de acesso corporativo (RBAC).",
        destaques: [
            "Motor contábil baseado em Domain Events com geração automática de lançamentos em partidas dobradas",
            "Conciliação bancária com vinculação e validação de extratos",
            "Folha de pagamento com cálculo de INSS, IRPF e fluxo de aprovação",
            "RBAC com auditoria e rastreabilidade de operações",
            "Arquitetura em camadas (Domain, Application, Infrastructure e API)",
            "543 testes automatizados entre unitários, integração e E2E",
        ],
        stack: ["C#", ".NET 9", "PostgreSQL", "Redis", "RabbitMQ", "React", "TypeScript", "Docker"],
        links: {
            demo: "https://kyros-financeiro-web.vercel.app",
            backRepo: "https://github.com/MessiahDev/FinanceiroApi",
            frontRepo: "https://github.com/MessiahDev/financeiro-web",
        },
        aviso: "A API está hospedada no plano gratuito do Render e pode levar até 50 segundos para acordar na primeira visita do dia. Caso apareça 404 NOT FOUND, feche a aba e tente novamente.",
    },
    {
        nome: "Concreto Urbano RJ",
        periodo: "2026",
        imagem: "/concreto-urbano-dashboard.webp",
        descricao: "Site institucional para uma empresa de concreto bombeado e usinado do Rio de Janeiro, criado para apresentar o serviço, exibir obras realizadas e transformar visitantes em pedidos de orçamento pelo WhatsApp.",
        destaques: [
            "Chamadas para orçamento via WhatsApp no cabeçalho e na seção principal",
            "Galeria de obras para demonstrar a experiência da empresa",
            "Navegação em página única: Início, Depoimentos, Obras e Sobre",
            "Layout responsivo para celular e desktop",
            "Componentes React reutilizáveis e dados da empresa centralizados em um só arquivo",
            "Publicado na Vercel",
        ],
        stack: ["React", "JavaScript", "Vite", "Tailwind CSS v4", "Vercel"],
        links: {
            demo: "https://concreto-urbano-rj.vercel.app/",
            frontRepo: "https://github.com/MessiahDev/concreto-urbano-rj",
        },
    },
]