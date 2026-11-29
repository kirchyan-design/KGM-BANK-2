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
- Aba "Empresa": o empreendedor cadastra o nome da empresa, CNPJ (aceita o novo CNPJ com letras), contato, chave Pix, dados bancários e instruções ao cliente. Mostra um resumo com os botões "Copiar dados para pagamento", "Copiar chave Pix" e "Compartilhar". Os dados ficam em `db.empresa`, junto com o resto da conta (e sincronizam nas contas da lista `SINCRONIZA`).
