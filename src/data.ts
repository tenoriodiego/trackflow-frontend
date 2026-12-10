export type Status='Criado'|'Em preparação'|'Enviado'|'Em trânsito'|'Saiu para entrega'|'Entregue'|'Falhou';
export interface Order{id:string;code:string;customer:string;city:string;status:Status;driver:string;eta:string;items:number;total:string}
export const orders:Order[]=[
{id:'#29109',code:'TF904797BR',customer:'Mariana Silva',city:'Guarulhos/SP',status:'Em trânsito',driver:'Carlos Mendes',eta:'Hoje, 16:40',items:3,total:'R$ 284,90'},
{id:'#29108',code:'TF904798BR',customer:'João Pereira',city:'São Paulo/SP',status:'Saiu para entrega',driver:'Ana Ribeiro',eta:'Hoje, 15:20',items:1,total:'R$ 99,90'},
{id:'#29107',code:'TF904799BR',customer:'Loja Central',city:'Campinas/SP',status:'Em preparação',driver:'—',eta:'Amanhã, 10:00',items:12,total:'R$ 1.420,00'},
{id:'#29106',code:'TF904800BR',customer:'Fernanda Lima',city:'Osasco/SP',status:'Entregue',driver:'Bruno Costa',eta:'Entregue 11:32',items:2,total:'R$ 176,50'},
{id:'#29105',code:'TF904801BR',customer:'Mercado Bom Preço',city:'Santo André/SP',status:'Criado',driver:'—',eta:'Amanhã, 14:00',items:8,total:'R$ 932,10'},
{id:'#29104',code:'TF904802BR',customer:'Ricardo Alves',city:'Mogi das Cruzes/SP',status:'Falhou',driver:'Carlos Mendes',eta:'Nova tentativa amanhã',items:1,total:'R$ 59,90'},
];
export const drivers=[
{name:'Carlos Mendes',vehicle:'Van Fiorino',plate:'ABC1D23',rating:'4,9',done:18,total:24,status:'Em rota'},
{name:'Ana Ribeiro',vehicle:'Moto CG 160',plate:'XYZ9K87',rating:'5,0',done:22,total:26,status:'Em rota'},
{name:'Bruno Costa',vehicle:'Caminhão 3/4',plate:'DEF4G56',rating:'4,8',done:9,total:11,status:'Disponível'},
];
export const timeline=['Pedido criado','Em preparação','Enviado','Em trânsito','Saiu para entrega','Entregue'];
