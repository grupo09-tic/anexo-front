 # Guia Rápido de Comandos Git
  Uma lista de referência para os comandos mais comuns e úteis do Git.
 
 ## ⚙️ Configuração Inicial
  Comandos para configurar suas informações de usuário no Git pela primeira vez.
 
 - `git config --global user.name "[seu nome]"`
   > Define o nome que será associado aos seus commits.
 
 - `git config --global user.email "[seu-email@exemplo.com]"`
   > Define o e-mail que será associado aos seus commits.
 
 - `git config --global --list`
   > Exibe todas as configurações globais do Git.
 
 ## 🚀 Iniciando um Repositório
 
 - `git init`
   > Inicia um novo repositório Git no diretório atual.
 
 - `git clone [url]`
   > Clona (baixa) um repositório existente de uma URL remota para o seu computador.
 
 ## 日常 Fluxo de Trabalho Básico
 
 Comandos do dia a dia para salvar seu progresso.
 
 - `git status`
   > Mostra o estado do seu diretório de trabalho e da área de staging (arquivos modificados, novos, etc.).
 
 - `git add [arquivo]`
   > Adiciona um arquivo específico à área de staging, preparando-o para o commit.
 
 - `git add .`
   > Adiciona todas as alterações (novos arquivos e modificações) no diretório atual à área de staging.
 
 - `git commit -m "[mensagem descritiva]"`
   > Grava um snapshot dos arquivos que estão na área de staging no histórico de versões.
 
 - `git commit -am "[mensagem descritiva]"`
   > Atalho para adicionar todos os arquivos já rastreados e comitá-los de uma só vez.
 
 ## 🌿 Branches (Ramos)
 
 Comandos para trabalhar com diferentes linhas de desenvolvimento.
 
 - `git branch`
   > Lista todos os branches locais.
 
 - `git branch [nome-do-branch]`
   > Cria um novo branch.
 
 - `git checkout [nome-do-branch]`
   > Muda para o branch especificado.
 
 - `git checkout -b [nome-do-branch]`
   > Cria um novo branch e já muda para ele.
 
 - `git merge [nome-do-branch]`
   > Une o histórico do branch especificado ao branch atual.
 
 - `git branch -d [nome-do-branch]`
   > Deleta um branch local (apenas se já foi mesclado).
 
 - `git branch -D [nome-do-branch]`
   > Força a exclusão de um branch, mesmo que não tenha sido mesclado.
 
 ## ☁️ Sincronizando com Repositórios Remotos
 
 - `git remote -v`
   > Lista os repositórios remotos configurados.
 
 - `git fetch [remote]`
   > Baixa o histórico de um repositório remoto, mas não o integra ao seu branch local.
 
 - `git pull [remote] [branch]`
   > Baixa o histórico do repositório remoto e o mescla com o seu branch local atual (`fetch` + `merge`).
 
 - `git push [remote] [branch]`
   > Envia os commits do seu branch local para o repositório remoto.
 
 ## 📜 Visualizando Histórico
 
 - `git log`
   > Mostra o histórico de commits do branch atual.
 
 - `git log --oneline`
   > Mostra o histórico de forma compacta, com um commit por linha.
 
 - `git log --graph --oneline --decorate`
   > Exibe o histórico com um gráfico de branches, de forma compacta.
 
 - `git diff`
   > Mostra as diferenças entre o seu diretório de trabalho e a área de staging.
 
 - `git diff --staged`
   > Mostra as diferenças entre a área de staging e o último commit.
 
 ## ⏪ Desfazendo Alterações
 
 - `git reset [arquivo]`
   > Remove um arquivo da área de staging, mas mantém as alterações no diretório de trabalho.
 
 - `git checkout -- [arquivo]`
   > Descarta as alterações em um arquivo no diretório de trabalho, restaurando a versão do último commit.
 
 - `git revert [hash-do-commit]`
   > Cria um novo commit que desfaz as alterações de um commit específico, preservando o histórico.
 
 - `git reset --hard [hash-do-commit]`
   > **(CUIDADO: Ação destrutiva)** Reseta o branch para um commit específico, descartando todas as alterações posteriores.