# Max Seg & Max Saúde — Apiahy

Aplicação web React + Vite para proteção patrimonial, SOS em modo de teste, telemedicina familiar em implantação, clube de descontos em Apiaí e gestão de comissões de afiliados via PIX.

## Funcionalidades Principais

- **Início & Botão SOS 2s (Modo de Teste)**: Acionamento de teste pressionando o botão SOS por 2 segundos com classificação de prioridade (`Crítica`, `Alta`, `Média`), captura de coordenadas GPS e progressão do protocolo (`Recebido`, `Despachado`, `A caminho`, `No local`), com canal provisório da Central `(15) 98149-3143` em implantação (`offline`).
- **Carteira VIP 3D (`Max Club`)**: Cartão interativo com rotação 3D frente e verso, QR Code para validação no comércio de Apiaí e resumo dos benefícios do plano Max Total.
- **Rede de Afiliados & PIX**: Cadastro único nos 3 pilares (`MaxSeg`, `Max Saúde`, `Max Benefícios`), link de indicação hexadecimal de 12 caracteres, árvore Unilevel e modal de saque via PIX.
- **Clube Max Apiahy**: Catálogo de parceiros locais em Apiaí com filtro por categoria (`Todos`, `Farmácias`, `Combustível`, `Mercados`, `Vestuário`) e geração de cupons exclusivos.
- **Insígnias & Gamificação (`Pins`)**: Pontuação XP e conquistas de membro VIP.
- **Telemedicina (`Max Saúde`)**: Fluxo de teleconsulta em fase de implantação, sem anúncio de atendimento 24h ou prazo de espera.
- **Painel Operacional Central Max (`Admin`)**: Gestão de protocolos ativos com filtro por bairro em Apiaí (`Centro`, `Pinheiros`, `Santa Bárbara`, `Vila Nova`, `Jardim Paraíso`), despacho por setor e configuração operacional da Central Max.
- **Cadastro do Titular & Tema**: Edição de perfil, até 3 contatos de emergência (com definição de contato principal) e alternância entre Modo Noturno (Escuro) e Modo Diurno (Claro).

## Desenvolvimento

```bash
npm install
npm run dev
```

O servidor de desenvolvimento inicia na porta `3000` (`http://0.0.0.0:3000`).

## Build e Testes

```bash
npm run build
npm test
```
