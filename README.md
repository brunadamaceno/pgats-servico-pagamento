# pgats-servico-pagamento

Projeto desenvolvido durante a Pós-Graduação em Automação de Testes de Software (PGATS), implementando um serviço de pagamento em JavaScript com testes automatizados e pipeline de integração contínua via GitHub Actions.

---

## Estrutura do projeto

```
pgats-servico-pagamento/
├── .github/
│   └── workflows/
│       └── ci.yml          # Pipeline de CI
├── src/
│   └── ServicoDePagamento.js
├── test/
│   └── ServicoDePagamento.test.js
├── package.json
└── README.md
```

---

## Tecnologias utilizadas

| Ferramenta | Finalidade |
|---|---|
| Node.js 20 | Ambiente de execução |
| Mocha | Framework de testes |
| mochawesome | Geração de relatório HTML dos testes |
| GitHub Actions | Orquestração da pipeline de CI |

---

## Pipeline de CI — GitHub Actions

O arquivo `.github/workflows/ci.yml` define a pipeline principal do projeto.

### Gatilhos (triggers)

A pipeline é executada em três situações:

**Push para a branch `main`**
Toda vez que um novo commit é enviado à branch principal, a pipeline dispara automaticamente, validando que nenhuma alteração quebrou os testes existentes.

```yaml
on:
  push:
    branches:
      - main
```

**Execução manual (`workflow_dispatch`)**
Permite acionar a pipeline diretamente pelo painel do GitHub, na aba *Actions*, sem necessidade de um novo commit. Útil para revalidar o estado do projeto ou testar a pipeline de forma isolada.

```yaml
  workflow_dispatch:
```

**Execução agendada (`schedule`)**
A pipeline roda automaticamente toda segunda-feira às 06:00 UTC. Isso garante que problemas externos — como atualizações de dependências que introduzem incompatibilidades — sejam detectados mesmo em períodos sem atividade de desenvolvimento.

```yaml
  schedule:
    - cron: '0 6 * * 1'
```

> A sintaxe cron segue o formato `minuto hora dia-do-mês mês dia-da-semana`. O valor `0 6 * * 1` significa "toda segunda-feira às 06:00".

---

### Etapas do job

O job `test` roda em `ubuntu-latest` e executa os seguintes passos:

**Checkout**
Clona o repositório no runner para que os arquivos do projeto estejam disponíveis.

**Setup Node.js**
Instala o Node.js 20 com cache do npm, evitando download repetido dos pacotes em execuções consecutivas.

**Install dependencies**
Executa `npm ci`, que instala as dependências de forma determinística a partir do `package-lock.json`, garantindo reprodutibilidade entre ambientes.

**Run tests**
Executa o Mocha com o reporter `mochawesome`, que gera um relatório HTML com o resultado de cada teste, tempo de execução e status de aprovação ou falha.

**Upload test report**
Armazena o relatório como artefato da pipeline usando `actions/upload-artifact`. O `if: always()` garante que o artefato seja salvo mesmo quando os testes falham — o que é essencial para diagnóstico de problemas.

---

## Relatório de testes

O relatório é gerado pelo **mochawesome** e armazenado como artefato na aba *Actions* do GitHub, disponível para download por 7 dias após cada execução.

Para acessar: abra a execução da pipeline → role até a seção *Artifacts* → baixe `test-report`.

O relatório contém:
- Total de testes executados
- Testes aprovados e reprovados
- Tempo de execução por teste
- Mensagens de erro em caso de falha

---

## Conceitos aplicados

### Integração Contínua (CI)

Prática de integrar código ao repositório principal com frequência, validando cada integração automaticamente via build e testes. O objetivo é detectar problemas cedo, reduzindo o custo de correção.

### GitHub Actions

Plataforma de automação nativa do GitHub. Workflows são definidos em arquivos YAML dentro de `.github/workflows/` e compostos por:

- **Triggers** — eventos que disparam o workflow (push, manual, schedule)
- **Jobs** — conjuntos de passos executados em um runner
- **Steps** — comandos ou *actions* reutilizáveis que compõem cada job
- **Runners** — máquinas virtuais fornecidas pelo GitHub (`ubuntu-latest`, `windows-latest` etc.)

### Artefatos de pipeline

Arquivos produzidos durante um job e preservados pelo GitHub para consulta posterior. Definidos com `actions/upload-artifact`. Úteis para relatórios, evidências de execução e builds gerados pela pipeline.

### `npm ci` vs `npm install`

O `npm ci` instala dependências exatamente como especificado no `package-lock.json`, sem resolver versões. Isso garante que o ambiente da pipeline seja idêntico ao ambiente local onde o lock file foi gerado.

### Execução condicional (`if: always()`)

Por padrão, o GitHub Actions pula passos subsequentes quando um passo anterior falha. O `if: always()` sobrescreve esse comportamento, garantindo que o upload do relatório ocorra independentemente do resultado dos testes.

---

## Como executar localmente

```bash
# Instalar dependências
npm ci

# Rodar os testes
npm test

# Rodar os testes com relatório HTML
npm test -- --reporter mochawesome --reporter-options reportDir=reports,reportFilename=index,html=true,json=false
```
