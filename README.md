# KGM-BANK-2
Banco virtual (demonstração).

- Qualquer alteração em `main` publica o site e o app se atualiza sozinho (ou puxando a tela para baixo).
- APK: aba Actions > "Gerar APK" > Run workflow. O APK fica em Releases ("KGM Bank - APK mais recente") e instala por cima do antigo.
- Não apague o arquivo `kgm-signing.keystore`: é ele que permite instalar por cima.

- Duas contas no mesmo app: só os e-mails da lista `DONO_MULTI` (no `index.html`) veem, no menu lateral, "Contas neste aparelho" com o botão "Adicionar outra conta" e a troca com um toque.
- Aba "Investir": renda fixa (CDB 100% do CDI, taxa real do Banco Central, juros diários proporcionais) e moedas/cripto com cotação real (AwesomeAPI). Os investimentos ficam guardados por conta, no aparelho.
- Ações (B3) na aba "Investir": PETR4, VALE3, ITUB4 e MGLU3 com cotação real (brapi.dev, sem token). Para listar mais ações, coloque um token em `BRAPI_TOKEN` e acrescente os códigos em `ACOES` no `index.html`.
- Resgate da renda fixa com 3 opções: valor total, só o valor aplicado ou só os juros (o que sobrar continua rendendo).

- Sincronização entre aparelhos: as contas da lista `SINCRONIZA` (no `index.html`) guardam saldo, extrato, contatos, chaves e investimentos também na nuvem (Firestore, coleção `dados`), então a mesma conta mostra as mesmas informações em qualquer aparelho. Vale a última alteração. Na primeira vez, os dados são enviados pelo aparelho em que a conta `SYNC_ORIGEM` está conectada. É preciso publicar o novo `firestore.rules` no Firebase.
- Aba "Empresa": conta da empresa separada da conta pessoal (saldo, extrato e chaves Pix próprios). O empreendedor cadastra nome, CNPJ (aceita o novo CNPJ com letras), contato e instruções; cadastra chaves Pix só do tipo e-mail ou chave aleatória; e os clientes KGM pagam nessas chaves, caindo no saldo da empresa. Dá para transferir valores entre a conta da empresa e a pessoal. Tem o botão "Copiar dados para pagamento". Dados em `db.empresa` (cadastro) e `db.emp` (conta), que sincronizam nas contas da lista `SINCRONIZA`. Não precisa mudar o `firestore.rules`.
- Cartão de crédito: botão "Quitar tudo" paga de uma vez todas as parcelas em aberto com o saldo da conta (se o saldo não cobrir, avisa quanto falta).
- @ da empresa: o nome da empresa agora é um @ único (ex.: @padariaestrela), no mesmo diretório dos @ de usuário, então não repete com outra empresa nem com outra pessoa. Clientes pagam a empresa pelo @ no Pix e no cartão de crédito. No crédito, em "Estabelecimento, serviço ou @empresa", digite o @: a empresa recebe o valor total na hora (conta da empresa) e o cliente fica com as parcelas. Os dois lados têm o comprovante (PDF/JPEG), e a empresa pode repassar ao cliente. Não precisa mudar o `firestore.rules`.
- Saldo da empresa: toda empresa começa com saldo R$ 0,00 e bloqueado (não dá para transferir entre a conta da empresa e a pessoal). Para desbloquear, adicione uma linha na lista `EMPRESAS_LIBERADAS` no `index.html` (por nome da empresa, e-mail ou usuário; com `credito` e `id` ela também soma o valor uma única vez) e salve no GitHub. Já liberada: KALYX (R$ 1.000.000.000,00).
