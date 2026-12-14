---
# Modelo de produto. Para criar um novo, copie este arquivo (o nome do arquivo
# vira o id do produto), preencha os campos e apague a linha `draft: true`.
title: Nome do produto
description: Resumo curto, que aparece no card e no topo do modal.
# tablatura | backing-track | preset
category: tablatura
# Capa em 16:10 (ex.: 1600×1000). Coloque o arquivo em src/assets/images/produtos/.
image: ../../assets/images/loja/tablaturas.webp
imageAlt: Descrição da imagem para leitores de tela
badges: [PDF, Guitar Pro]
purchaseOptions:
  - name: Tablatura
    description: Arquivo em PDF e Guitar Pro.
    price: 29.9
    checkoutLink: https://exemplo.com/checkout
publishedAt: 2026-12-14
draft: true
---

O corpo do arquivo é a descrição completa do produto, em Markdown, exibida no
modal de compra. Pode ter **negrito**, listas e parágrafos.

- O que vem no arquivo
- Nível de dificuldade
- Afinação e andamento
