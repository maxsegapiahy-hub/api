# Perfil operacional da Central Max Apiahy

A Central Max Apiahy foi preparada como a referência operacional compartilhada entre o aplicativo e o backend.

| Campo | Configuração |
|---|---|
| Identificador | `central-max-apiahy` |
| Nome | Central Max Apiahy |
| Região | Apiaí · SP |
| Telefone provisório | (15) 98149-3143 |
| WhatsApp próprio | Não contratado |
| Disponibilidade | Em implantação (atendimento provisório) |
| Serviço | Proteção, saúde e pronta resposta (SOS em modo de teste) |
| Status inicial | Offline (`offline` · em implantação) |
| Atendimento 24 horas | Não anunciado |
| Prazo de resposta | Não anunciado |

Os canais previstos na fase atual são SOS em modo de teste com localização GPS, telefone provisório `(15) 98149-3143` e acompanhamento do protocolo de teste no aplicativo. WhatsApp próprio, atendimento 24 horas e prazo de resposta em minutos não são anunciados durante a implantação. O endpoint público `central.profile` expõe esse perfil ao cliente; cada resposta autenticada de SOS também inclui a configuração da Central usada no atendimento.

O telefone e o nome continuam editáveis no cadastro local do usuário para permitir ajustes operacionais. A fonte padrão compartilhada permanece em `shared/max-seg.ts`, evitando divergência entre interface, backend e testes.

## Operação administrativa

Operadores autorizados acessam `/admin`. A tela permite editar identidade, canais, disponibilidade, meta de atendimento e status operacional da Central. O painel lista protocolos SOS ativos e atualiza os dados automaticamente a cada cinco segundos, permitindo avançar o atendimento entre recebido, despachando, a caminho, no local, cancelado e encerrado.

## Prioridade SOS

O app solicita o tipo de emergência antes de capturar o GPS. Segurança e incêndio recebem prioridade **crítica**; saúde e acidente recebem prioridade **alta**; outras ocorrências recebem prioridade **média**. A mesma regra é aplicada no backend para evitar que uma alteração de interface modifique a classificação operacional.
