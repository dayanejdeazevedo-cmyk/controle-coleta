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

## Próximo passo
- Testar a câmera no celular da fábrica com pacotes reais.

## Decisões
- Pacotes são levados na agência J&T (não é coleta na fábrica).
- Bipar pela câmera do celular (sem pistola).
- A lista entra copiando e colando a tela do UpSeller (o botão Exportar do UpSeller não abriu).
