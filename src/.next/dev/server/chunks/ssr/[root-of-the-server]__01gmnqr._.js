module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[project]/Desktop/interface-de-site-de-filmes/lib/utils.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/interface-de-site-de-filmes/node_modules/clsx/dist/clsx.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/interface-de-site-de-filmes/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-ssr] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
}),
"[project]/Desktop/interface-de-site-de-filmes/components/avatar-initials.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AvatarInitials",
    ()=>AvatarInitials
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/interface-de-site-de-filmes/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/interface-de-site-de-filmes/lib/utils.ts [app-ssr] (ecmascript)");
;
;
const sizeMap = {
    sm: 'size-7 text-[11px]',
    md: 'size-9 text-xs',
    lg: 'size-12 text-sm'
};
function initials(name) {
    return name.split(' ').slice(0, 2).map((n)=>n[0]).join('').toUpperCase();
}
function AvatarInitials({ user, size = 'md', className }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('inline-flex shrink-0 items-center justify-center rounded-full font-semibold text-background ring-2 ring-background', sizeMap[size], className),
        style: {
            backgroundColor: user.color
        },
        "aria-hidden": "true",
        children: initials(user.name)
    }, void 0, false, {
        fileName: "[project]/Desktop/interface-de-site-de-filmes/components/avatar-initials.tsx",
        lineNumber: 29,
        columnNumber: 5
    }, this);
}
}),
"[project]/Desktop/interface-de-site-de-filmes/lib/mock-data.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "activities",
    ()=>activities,
    "challenges",
    ()=>challenges,
    "collabList",
    ()=>collabList,
    "getMovie",
    ()=>getMovie,
    "movies",
    ()=>movies,
    "users",
    ()=>users
]);
const users = [
    {
        id: 'u1',
        name: 'Marina Alves',
        handle: 'marina',
        color: 'oklch(0.74 0.11 195)'
    },
    {
        id: 'u2',
        name: 'Caio Ferreira',
        handle: 'caiof',
        color: 'oklch(0.7 0.12 150)'
    },
    {
        id: 'u3',
        name: 'Bia Nunes',
        handle: 'bia.cine',
        color: 'oklch(0.82 0.14 80)'
    },
    {
        id: 'u4',
        name: 'Rafael Lima',
        handle: 'rafa',
        color: 'oklch(0.66 0.16 30)'
    },
    {
        id: 'u5',
        name: 'Júlia Costa',
        handle: 'jucosta',
        color: 'oklch(0.62 0.13 260)'
    },
    {
        id: 'u6',
        name: 'Pedro Rocha',
        handle: 'pedror',
        color: 'oklch(0.7 0.13 320)'
    }
];
const movies = [
    {
        id: 'neon-drift',
        title: 'Neon Drift',
        year: 2024,
        director: 'Lana Okafor',
        genres: [
            'Ficção Científica',
            'Suspense'
        ],
        runtime: 128,
        rating: 4.3,
        votes: 12840,
        poster: '/posters/neon-drift.png',
        synopsis: 'Em uma metrópole movida a luz e dados, uma mensageira descobre um sinal capaz de reescrever a memória da cidade — e precisa decidir o que vale a pena lembrar.',
        platforms: [
            'Netflix',
            'Max',
            'Prime Video'
        ],
        criteria: {
            roteiro: 4.2,
            atuacao: 4.5,
            fotografia: 4.8,
            trilha: 4.6
        }
    },
    {
        id: 'ultimo-inverno',
        title: 'O Último Inverno',
        year: 2023,
        director: 'Henrik Sól',
        genres: [
            'Drama'
        ],
        runtime: 112,
        rating: 4.6,
        votes: 8210,
        poster: '/posters/ultimo-inverno.png',
        synopsis: 'Após uma perda, uma mulher retorna à casa da infância nas montanhas e reencontra fantasmas afetivos enquanto a neve isola o vilarejo.',
        platforms: [
            'Mubi',
            'Prime Video'
        ],
        criteria: {
            roteiro: 4.7,
            atuacao: 4.8,
            fotografia: 4.5,
            trilha: 4.3
        }
    },
    {
        id: 'mares-profundas',
        title: 'Marés Profundas',
        year: 2025,
        director: 'Yuki Tanaka',
        genres: [
            'Suspense',
            'Aventura'
        ],
        runtime: 134,
        rating: 4.1,
        votes: 5430,
        poster: '/posters/mares-profundas.png',
        synopsis: 'Uma equipe de mergulhadores investiga um eco vindo das profundezas e descobre que algo lá embaixo está respondendo.',
        platforms: [
            'Disney+',
            'Max'
        ],
        criteria: {
            roteiro: 3.9,
            atuacao: 4.0,
            fotografia: 4.7,
            trilha: 4.4
        }
    },
    {
        id: 'cidade-de-vidro',
        title: 'Cidade de Vidro',
        year: 2022,
        director: 'Marco Vélez',
        genres: [
            'Noir',
            'Crime'
        ],
        runtime: 121,
        rating: 4.4,
        votes: 9980,
        poster: '/posters/cidade-de-vidro.png',
        synopsis: 'Um detetive insone persegue um caso impossível por uma cidade que nunca para de chover, onde cada reflexo esconde uma verdade.',
        platforms: [
            'Max',
            'Apple TV+'
        ],
        criteria: {
            roteiro: 4.5,
            atuacao: 4.3,
            fotografia: 4.6,
            trilha: 4.2
        }
    },
    {
        id: 'heranca',
        title: 'Herança',
        year: 2024,
        director: 'Sofia Renault',
        genres: [
            'Drama',
            'Família'
        ],
        runtime: 105,
        rating: 4.0,
        votes: 4120,
        poster: '/posters/heranca.png',
        synopsis: 'Dois irmãos se reencontram para dividir a casa dos pais e acabam dividindo, também, tudo que nunca conseguiram dizer.',
        platforms: [
            'Netflix',
            'Globoplay'
        ],
        criteria: {
            roteiro: 4.3,
            atuacao: 4.4,
            fotografia: 3.9,
            trilha: 3.8
        }
    },
    {
        id: 'velocidade-maxima',
        title: 'Velocidade Máxima',
        year: 2025,
        director: 'Drew Halston',
        genres: [
            'Ação'
        ],
        runtime: 118,
        rating: 3.8,
        votes: 15300,
        poster: '/posters/velocidade-maxima.png',
        synopsis: 'Uma pilota aposentada volta às pistas clandestinas para pagar uma dívida — e descobre que a corrida mais perigosa é contra o próprio passado.',
        platforms: [
            'Prime Video',
            'Netflix'
        ],
        criteria: {
            roteiro: 3.5,
            atuacao: 3.7,
            fotografia: 4.2,
            trilha: 4.5
        }
    },
    {
        id: 'floresta-silenciosa',
        title: 'A Floresta Silenciosa',
        year: 2023,
        director: 'Greta Møller',
        genres: [
            'Terror',
            'Suspense'
        ],
        runtime: 99,
        rating: 4.2,
        votes: 6700,
        poster: '/posters/floresta-silenciosa.png',
        synopsis: 'Um grupo de amigos acampa numa floresta onde os sons desaparecem ao anoitecer. No silêncio absoluto, algo começa a se aproximar.',
        platforms: [
            'Shudder',
            'Max'
        ],
        criteria: {
            roteiro: 4.0,
            atuacao: 4.1,
            fotografia: 4.5,
            trilha: 4.7
        }
    },
    {
        id: 'coracao-de-aco',
        title: 'Coração de Aço',
        year: 2021,
        director: 'Amir Haddad',
        genres: [
            'Drama',
            'Guerra'
        ],
        runtime: 142,
        rating: 4.5,
        votes: 11200,
        poster: '/posters/coracao-de-aco.png',
        synopsis: 'Na linha de frente de um conflito esquecido, um jovem soldado escreve cartas que talvez nunca cheguem — e encontra humanidade onde menos esperava.',
        platforms: [
            'Apple TV+',
            'Prime Video'
        ],
        criteria: {
            roteiro: 4.6,
            atuacao: 4.7,
            fotografia: 4.4,
            trilha: 4.5
        }
    }
];
function getMovie(id) {
    return movies.find((m)=>m.id === id) ?? movies[0];
}
const activities = [
    {
        id: 'a1',
        user: users[0],
        movie: movies[1],
        rating: 5,
        liked: true,
        review: 'Um soco no estômago da forma mais bonita possível. A fotografia da neve dialoga com o luto de um jeito que ainda não consigo descrever.',
        timeAgo: 'há 2h'
    },
    {
        id: 'a2',
        user: users[1],
        movie: movies[0],
        rating: 4,
        liked: true,
        review: 'A reviravolta do terceiro ato muda completamente a relação da protagonista com a cidade — eu não vi vindo de jeito nenhum.',
        spoiler: true,
        timeAgo: 'há 4h'
    },
    {
        id: 'a3',
        user: users[2],
        movie: movies[3],
        rating: 4,
        liked: false,
        review: 'Noir impecável de clima, mesmo quando o roteiro se perde um pouco no meio.',
        timeAgo: 'há 6h'
    },
    {
        id: 'a4',
        user: users[3],
        movie: movies[5],
        rating: 3,
        liked: false,
        review: 'Adrenalina garantida, história esquecível. Mas a trilha sonora é absurda.',
        timeAgo: 'há 8h'
    },
    {
        id: 'a5',
        user: users[4],
        movie: movies[7],
        rating: 5,
        liked: true,
        review: 'Saí do cinema em silêncio. Poucas vezes um filme de guerra me lembrou tanto da delicadeza humana.',
        timeAgo: 'há 12h'
    },
    {
        id: 'a6',
        user: users[5],
        movie: movies[6],
        rating: 4,
        liked: true,
        timeAgo: 'há 1 dia'
    }
];
const challenges = [
    {
        id: 'c1',
        title: 'Maratona de Junho',
        description: 'Assista 10 filmes este mês',
        progress: 7,
        total: 10,
        icon: 'flame'
    },
    {
        id: 'c2',
        title: 'Volta ao Mundo',
        description: 'Filmes de 5 países diferentes',
        progress: 3,
        total: 5,
        icon: 'compass'
    },
    {
        id: 'c3',
        title: 'Crítico do Mês',
        description: 'Escreva 8 resenhas',
        progress: 8,
        total: 8,
        icon: 'medal'
    }
];
const collabList = {
    id: 'l1',
    title: 'Sessões de Sexta',
    description: 'A fila democrática do nosso cineclube. Suba o que você quer ver primeiro.',
    creator: users[0],
    collaborators: [
        users[1],
        users[2],
        users[3],
        users[4]
    ],
    items: [
        {
            movie: movies[7],
            addedBy: users[2],
            votes: 42,
            youVoted: 1
        },
        {
            movie: movies[1],
            addedBy: users[0],
            votes: 38,
            youVoted: 0
        },
        {
            movie: movies[3],
            addedBy: users[4],
            votes: 31,
            youVoted: 0
        },
        {
            movie: movies[0],
            addedBy: users[1],
            votes: 27,
            youVoted: -1
        },
        {
            movie: movies[6],
            addedBy: users[3],
            votes: 19,
            youVoted: 0
        },
        {
            movie: movies[2],
            addedBy: users[2],
            votes: 12,
            youVoted: 0
        }
    ]
};
}),
"[project]/Desktop/interface-de-site-de-filmes/components/app-shell.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AppShell",
    ()=>AppShell
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/interface-de-site-de-filmes/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/interface-de-site-de-filmes/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/interface-de-site-de-filmes/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clapperboard$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clapperboard$3e$__ = __turbopack_context__.i("[project]/Desktop/interface-de-site-de-filmes/node_modules/lucide-react/dist/esm/icons/clapperboard.mjs [app-ssr] (ecmascript) <export default as Clapperboard>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__ = __turbopack_context__.i("[project]/Desktop/interface-de-site-de-filmes/node_modules/lucide-react/dist/esm/icons/house.mjs [app-ssr] (ecmascript) <export default as Home>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/Desktop/interface-de-site-de-filmes/node_modules/lucide-react/dist/esm/icons/heart.mjs [app-ssr] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$list$2d$music$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ListMusic$3e$__ = __turbopack_context__.i("[project]/Desktop/interface-de-site-de-filmes/node_modules/lucide-react/dist/esm/icons/list-music.mjs [app-ssr] (ecmascript) <export default as ListMusic>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/Desktop/interface-de-site-de-filmes/node_modules/lucide-react/dist/esm/icons/search.mjs [app-ssr] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/interface-de-site-de-filmes/lib/utils.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$components$2f$avatar$2d$initials$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/interface-de-site-de-filmes/components/avatar-initials.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/interface-de-site-de-filmes/lib/mock-data.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
const nav = [
    {
        href: '/',
        label: 'Feed',
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__["Home"]
    },
    {
        href: '/filme/neon-drift',
        label: 'Filmes',
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clapperboard$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clapperboard$3e$__["Clapperboard"]
    },
    {
        href: '/match',
        label: 'Match',
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"]
    },
    {
        href: '/listas',
        label: 'Listas',
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$list$2d$music$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ListMusic$3e$__["ListMusic"]
    }
];
function isActive(pathname, href) {
    if (href === '/') return pathname === '/';
    if (href.startsWith('/filme')) return pathname.startsWith('/filme');
    return pathname.startsWith(href);
}
function AppShell({ children }) {
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])();
    const me = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["users"][5];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen lg:flex",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                className: "sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-border bg-sidebar px-4 py-6 lg:flex",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: "/",
                        className: "mb-8 flex items-center gap-2 px-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clapperboard$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clapperboard$3e$__["Clapperboard"], {
                                    size: 20
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/interface-de-site-de-filmes/components/app-shell.tsx",
                                    lineNumber: 33,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/Desktop/interface-de-site-de-filmes/components/app-shell.tsx",
                                lineNumber: 32,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-lg font-semibold tracking-tight",
                                children: "CineMatch"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/interface-de-site-de-filmes/components/app-shell.tsx",
                                lineNumber: 35,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/interface-de-site-de-filmes/components/app-shell.tsx",
                        lineNumber: 31,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "flex flex-col gap-1",
                        children: nav.map((item)=>{
                            const active = isActive(pathname, item.href);
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: item.href,
                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors', active ? 'bg-primary/15 text-primary' : 'text-muted-foreground hover:bg-secondary hover:text-foreground'),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(item.icon, {
                                        size: 18
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/interface-de-site-de-filmes/components/app-shell.tsx",
                                        lineNumber: 52,
                                        columnNumber: 17
                                    }, this),
                                    item.label
                                ]
                            }, item.href, true, {
                                fileName: "[project]/Desktop/interface-de-site-de-filmes/components/app-shell.tsx",
                                lineNumber: 42,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/Desktop/interface-de-site-de-filmes/components/app-shell.tsx",
                        lineNumber: 38,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "mt-4 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                size: 18
                            }, void 0, false, {
                                fileName: "[project]/Desktop/interface-de-site-de-filmes/components/app-shell.tsx",
                                lineNumber: 60,
                                columnNumber: 11
                            }, this),
                            "Buscar filmes"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/interface-de-site-de-filmes/components/app-shell.tsx",
                        lineNumber: 59,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-auto flex items-center gap-3 rounded-xl bg-secondary/60 p-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$components$2f$avatar$2d$initials$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AvatarInitials"], {
                                user: me
                            }, void 0, false, {
                                fileName: "[project]/Desktop/interface-de-site-de-filmes/components/app-shell.tsx",
                                lineNumber: 65,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "min-w-0",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "truncate text-sm font-medium",
                                        children: me.name
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/interface-de-site-de-filmes/components/app-shell.tsx",
                                        lineNumber: 67,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "truncate text-xs text-muted-foreground",
                                        children: [
                                            "@",
                                            me.handle
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/interface-de-site-de-filmes/components/app-shell.tsx",
                                        lineNumber: 68,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/interface-de-site-de-filmes/components/app-shell.tsx",
                                lineNumber: 66,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/interface-de-site-de-filmes/components/app-shell.tsx",
                        lineNumber: 64,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/interface-de-site-de-filmes/components/app-shell.tsx",
                lineNumber: 30,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 pb-20 lg:pb-0",
                children: children
            }, void 0, false, {
                fileName: "[project]/Desktop/interface-de-site-de-filmes/components/app-shell.tsx",
                lineNumber: 74,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                className: "fixed inset-x-0 bottom-0 z-50 flex items-center justify-around border-t border-border bg-sidebar/95 px-2 py-2 backdrop-blur lg:hidden",
                children: nav.map((item)=>{
                    const active = isActive(pathname, item.href);
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: item.href,
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('flex flex-1 flex-col items-center gap-1 rounded-lg py-1.5 text-[11px] font-medium transition-colors', active ? 'text-primary' : 'text-muted-foreground'),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$interface$2d$de$2d$site$2d$de$2d$filmes$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(item.icon, {
                                size: 20
                            }, void 0, false, {
                                fileName: "[project]/Desktop/interface-de-site-de-filmes/components/app-shell.tsx",
                                lineNumber: 89,
                                columnNumber: 15
                            }, this),
                            item.label
                        ]
                    }, item.href, true, {
                        fileName: "[project]/Desktop/interface-de-site-de-filmes/components/app-shell.tsx",
                        lineNumber: 81,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/Desktop/interface-de-site-de-filmes/components/app-shell.tsx",
                lineNumber: 77,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/interface-de-site-de-filmes/components/app-shell.tsx",
        lineNumber: 28,
        columnNumber: 5
    }, this);
}
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/dynamic-access-async-storage.external.js [external] (next/dist/server/app-render/dynamic-access-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/dynamic-access-async-storage.external.js", () => require("next/dist/server/app-render/dynamic-access-async-storage.external.js"));

module.exports = mod;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__01gmnqr._.js.map