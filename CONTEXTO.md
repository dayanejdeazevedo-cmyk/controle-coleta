# Controle de Coleta — CONTEXTO

## O que é
App simples (uma página, `index.html`) para o celular da fábrica:
1. **Lista**: cola o texto copiado do UpSeller (Pedidos → Para Retirada, abas "Para Retirada" e "Problema de Retirada"). O app separa os prontos dos cancelados.
2. **Bipar**: na agência da J&T, bipa cada etiqueta pela câmera (ou digita). Verde = pode entregar; vermelho = CANCELADO, não entregar; laranja = fora da lista ou já entregue antes.
3. **Fechar**: nome de quem recebeu na J&T, assinatura na tela e foto da pilha → comprovante (manda no WhatsApp / imprime).
4. **Histórico**: guarda as últimas 60 entregas no próprio celular; copia planilha para o Excel.

Os dados ficam só no celular (localStorage). Não tem senha, servidor nem custo.

## Onde parou (12/12/2026)
- Versão 1 feita e testada no computador com lista de verdade do UpSeller (105 pedidos: 83 cancelados + 22 prontos, leitura certa).
- Testado: barrar cancelado, recusar repetido, pacote fora da lista, assinatura e comprovante.
- **Não testado ainda:** câmera no celular (precisa estar publicado num link https).

## Publicado
- Link do app: https://dayanejdeazevedo-cmyk.github.io/controle-coleta/
- Repositório: https://github.com/dayanejdeazevedo-cmyk/controle-coleta (público; não tem dado de cliente)

## Versão 1.1 (12/12/2026)
- Nome novo: **Lovic · Expedição**. Visual rosa e ameixa, com desenho de novelo e pacote.
- Aba **Ajuda** com o passo a passo dentro do app.
- `guia.html`: folha A4 com desenhos, para imprimir e colar na expedição.
- Ícone próprio (`icon-192.png` e `icon-512.png`, um "L" provisório) e `manifest.json`, para virar app na tela do celular.
- Falta o logo oficial: quando mandarem o PNG, é só trocar os ícones e o "L" do topo.

## Versão 2: tempo real (12/12/2026)
- Os dados agora ficam na planilha do Google **"Lovic Expedição"**, no Drive da Dayane, com as abas Lista, Bipes e Comprovantes.
- As fotos e assinaturas vão para a pasta do Drive "Lovic Expedição - fotos".
- O programa da planilha (Apps Script) está publicado como App da Web. A cópia fica em `apps-script/Code.gs`, sem o código.
- Na primeira vez, cada aparelho digita o **código da fábrica** (está no `.env`, que não sobe pro GitHub) e o nome de quem usa.
- A lista é colada uma vez (de preferência no computador) e aparece em todos os aparelhos. A tela Início mostra "Ao vivo hoje" (últimos bipes) e as entregas fechadas, e atualiza a cada 15 segundos.
- Sem internet: o app guarda os bipes numa fila e manda quando a internet volta.
- Avisa se outro aparelho já bipou o mesmo pacote.
- Testado com 2 aparelhos (computador + Chrome): lista, bipes, aviso de "já bipou", comprovante. Os dados de teste foram apagados da planilha.
- **Se mudar o programa da planilha:** Implantar → Gerenciar implantações → editar → Nova versão (assim o endereço não muda).

## Versão 2.1: pontos de entrega (12/12/2026)
- Cada pacote ganha um **ponto**, tirado da transportadora no UpSeller: J&T, Shopee, Mercado Livre, iMile (Shein), IMB (Shein) ou Retirada pelo cliente.
- Corrigida a leitura da Shein "IMB": o código vem depois de uma linha "[RC01]".
- Na tela Bipar, a pessoa escolhe o ponto antes de bipar. Pacote de outro ponto: aviso laranja e o pacote não entra na entrega.
- O comprovante sai com o nome do ponto. A tela Início mostra "Falta sair por ponto".
- A planilha ganhou a coluna "ponto" nas abas Lista e Comprovantes (programa da planilha, versão 2).
- Testado com a lista real do UpSeller: Para Imprimir 100/100 lidos (J&T 74, Shopee 21, IMB 2, iMile 1, Mercado Livre 1, Retirada 1) e Para Retirada 22/22.

## Visual com o logo oficial (12/12/2026)
- `logo.png` é o logo da Lovic Tricot (mármore bege, letras pretas, borda dourada), recortado da imagem que a Dayane mandou.
- `icon-192.png` e `icon-512.png` são os ícones da tela do celular, feitos com o logo.
- Cores do app e da folha A4: bege mármore, preto e dourado (#b8975a). Antes eram rosa e ameixa.

## Próximo passo
- Testar a câmera no celular da fábrica com pacotes reais.

## Decisões
- Pacotes são levados na agência J&T (não é coleta na fábrica).
- Bipar pela câmera do celular (sem pistola).
- A lista entra copiando e colando a tela do UpSeller (o botão Exportar do UpSeller não abriu).
