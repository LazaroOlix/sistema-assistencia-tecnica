# OmegaTech - Sistema de Assistência Técnica

Olá! Eu sou o Lazaro Silva de Oliveira, técnico em manutenção de impressoras e computadores, e desenvolvi este sistema para organizar o dia a dia da minha assistência técnica.

A ideia do projeto nasceu da minha rotina de atendimento: em vez de controlar as ordens de serviço em papel ou planilhas soltas, criei uma tela simples e direta onde consigo cadastrar cada equipamento que entra, acompanhar o andamento do reparo e ter uma visão rápida do faturamento estimado.

## Funcionalidades

- Dashboard com total de ordens, ordens em andamento, ordens concluídas e faturamento estimado
- Cadastro de nova ordem de serviço com cliente, telefone, equipamento, problema relatado, valor e status
- Lista de ordens em tabela, com busca por cliente, equipamento ou problema
- Filtro por status (Aberta, Em andamento, Aguardando peça e Concluída)
- Alteração do status da ordem direto na tabela
- Exclusão de ordens com confirmação
- Salvamento automático no navegador com localStorage, para os dados continuarem lá ao reabrir a página
- Layout responsivo, que funciona bem no computador e no celular

## Tecnologias utilizadas

- HTML5 para a estrutura da página
- CSS3 para o visual, com visual simples em azul, cinza e branco
- JavaScript para toda a lógica do sistema

Não usei nenhuma biblioteca externa: é um projeto leve, feito só com o básico da web, do jeito que eu gosto de trabalhar.

## Como abrir o projeto

1. Baixe ou clone este repositório
2. Abra a pasta do projeto
3. Dê dois cliques no arquivo `index.html` para abrir no navegador

Pronto: o sistema já abre com algumas ordens de exemplo para você testar a busca, os filtros e o cadastro. Os dados que você cadastrar ficam salvos no seu navegador.

## Estrutura do projeto

- `index.html` - estrutura da página
- `style.css` - estilos e layout responsivo
- `app.js` - lógica do sistema e dados de exemplo

## Privacidade e segurança

As ordens cadastradas ficam salvas somente no navegador de quem está usando o sistema (localStorage). Nada é enviado para servidor nenhum e o projeto não guarda senhas nem dados sensíveis. Os nomes e telefones que aparecem ao abrir são apenas exemplos fictícios que eu criei para demonstração.

Também tomei alguns cuidados no código: os textos digitados são exibidos como texto puro na tela, os campos têm limite de tamanho e validação, e a página só carrega os arquivos dela mesma.

## Sobre mim

Trabalho com manutenção de impressoras e computadores e estou construindo meu portfólio de projetos web. Este sistema representa bem o que eu busco: resolver um problema real da minha área com uma ferramenta simples, rápida e fácil de usar.

Obrigado pela visita! Se quiser trocar uma ideia sobre assistência técnica ou desenvolvimento web, é só me chamar.

- Lazaro Silva de Oliveira
