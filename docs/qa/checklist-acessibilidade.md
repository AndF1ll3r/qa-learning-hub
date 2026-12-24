# Checklist de QA — Acessibilidade Web

Modelo de inspeção manual para projetos educacionais. Não substitui auditoria completa nem garante conformidade.

## Identificação da execução

| Campo | Preencher |
| --- | --- |
| Aplicação / versão | |
| URL autorizada | |
| Ambiente / navegador | |
| Data / responsável | |
| Escopo (páginas e fluxos) | |
| Tecnologias assistivas utilizadas | |

**Status:** Não executado · Aprovado · Falhou · Bloqueado · Não aplicável.

## Cenários de teste

| ID | Cenário | Passos de validação | Resultado esperado |
| --- | --- | --- | --- |
| ACC-01 | Navegação por teclado | Usar Tab, Shift+Tab e Enter nos controles interativos | Controles acessíveis e ordem de foco coerente |
| ACC-02 | Foco visível | Navegar por todos os controles com teclado | O elemento focado permanece identificável |
| ACC-03 | Campos de formulário | Verificar rótulos visíveis e associação programática | Cada campo possui nome acessível adequado |
| ACC-04 | Mensagens de erro | Enviar formulário de estudo com campo obrigatório vazio | Erro identificado de forma clara e associado ao campo |
| ACC-05 | Imagens informativas | Inspecionar texto alternativo e finalidade das imagens | Alternativas textuais comunicam o conteúdo relevante; decoração não gera ruído |
| ACC-06 | Estrutura | Inspecionar títulos, landmarks e ordem de leitura | Estrutura facilita entender e navegar pelo conteúdo |
| ACC-07 | Contraste | Medir contraste nas combinações reais de texto e fundo | Contraste atende ao critério selecionado para o escopo de avaliação |
| ACC-08 | Redimensionamento | Ampliar a página e revisar a utilização dos componentes | Conteúdo e ações essenciais permanecem utilizáveis |
| ACC-09 | Diálogos | Abrir e fechar um diálogo usando teclado | Foco é gerenciado e retorna ao contexto apropriado |
| ACC-10 | Leitor de tela | Executar fluxo de estudo com tecnologia assistiva disponível | Nomes, estados e feedback dos controles são compreensíveis |

## Registro de execução

| ID | Status | Resultado observado | Evidência / Issue |
| --- | --- | --- | --- |
| ACC-01 | Não executado | | |
| ACC-02 | Não executado | | |
| ACC-03 | Não executado | | |
| ACC-04 | Não executado | | |
| ACC-05 | Não executado | | |
| ACC-06 | Não executado | | |
| ACC-07 | Não executado | | |
| ACC-08 | Não executado | | |
| ACC-09 | Não executado | | |
| ACC-10 | Não executado | | |

## Modelo de defeito

- **Título:** [Acessibilidade] [Componente] Descrição objetiva do problema
- **Cenário:** ID do teste e ambiente.
- **Pré-condições:** estado necessário para reproduzir.
- **Passos:** sequência mínima de reprodução.
- **Esperado:** comportamento necessário.
- **Atual:** comportamento observado.
- **Impacto:** barreira identificada para o usuário.
- **Evidência:** captura ou descrição, sem dados pessoais.
- **Reteste:** versão corrigida e resultado.

## Critérios de encerramento

- Registrar os cenários executados, falhas e bloqueios.
- Vincular defeitos às evidências e ao cenário quando possível.
- Distinguir resultados reais de exemplos.
- Documentar o escopo e as limitações da inspeção.

> Todos os status iniciais são não executados. Este documento é um modelo de estudo e não contém evidências de uma execução real.
