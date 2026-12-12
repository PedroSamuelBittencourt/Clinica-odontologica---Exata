# Exata Odontologia — Landing page (demonstração)

React + Vite + TypeScript + Tailwind CSS + Lucide.

## Rodar localmente
```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera /dist
```

## Onde editar
- `src/data/clinic.ts`: telefone, endereço, nota, avaliações, links de mapa, horários (vazio de propósito).
- `src/data/images.ts` + `public/images/`: imagens do site.
- `tailwind.config.js`: cores e fontes.

## Publicar no GitHub Pages
1. Suba o projeto para um repositório (branch `main`).
2. Em Settings > Pages, selecione **Source: GitHub Actions**.
3. O workflow `.github/workflows/deploy.yml` publica a cada push.

## Observações
- Nota 5,0 e 607 avaliações são dados públicos identificados, não atualizados em tempo real.
- Nenhum nome de profissional, CRO, horário, convênio, preço ou depoimento foi incluído.
