# Vídeos de fundo

Os vídeos de fundo do site ficam em `public/videos/` e são listados em um arquivo só: `src/content/videos.ts`. Para trocar um vídeo, basta substituir os arquivos (mantendo os nomes) ou apontar a entrada para os arquivos novos.

## Vídeos atuais (teste)

São vídeos de teste, de outras igrejas, usados só para validar o visual em development e staging. Vão ser trocados por vídeos da Igreja Matriz.

| Uso | Arquivos | Fonte | Autor | Licença |
|---|---|---|---|---|
| Topo da página inicial | `hero.mp4`, `hero.webm`, `hero-poster.jpg` | [Drone Footage Of A Church Tower](https://www.pexels.com/video/drone-footage-of-a-church-tower-4617444/) | Kelly, no Pexels | [Licença Pexels](https://www.pexels.com/license/) |
| Seção do padroeiro | `patron.mp4`, `patron.webm`, `patron-poster.jpg` | [Aerial Footage Of The Church In The Farm](https://www.pexels.com/video/aerial-footage-of-the-church-in-the-farm-3769546/) | Taryn Elliott, no Pexels | [Licença Pexels](https://www.pexels.com/license/) |
| Cartão "como chegar" | `visit.mp4`, `visit.webm`, `visit-poster.jpg` | [An aerial view of a church in the middle of a town](https://www.pexels.com/video/an-aerial-view-of-a-church-in-the-middle-of-a-town-27695820/) | David Pickup, no Pexels | [Licença Pexels](https://www.pexels.com/license/) |

A licença do Pexels permite uso gratuito, inclusive com modificação, sem exigir crédito. Baixados em 2026-12-19.

## Peso

| Vídeo | mp4 | webm | poster |
|---|---|---|---|
| `hero` (12 s) | 1,33 MB | 1,16 MB | 112 KB |
| `patron` (11,5 s) | 2,51 MB | 1,86 MB | 181 KB |
| `visit` (8 s) | 1,49 MB | 1,66 MB | 261 KB |

Total da pasta: 10,6 MB. Cada visitante baixa só um formato de cada vídeo, e só quando a seção chega perto da tela.

## Como preparar um vídeo novo

Meta: 1280x720, sem áudio, de 8 a 12 segundos, até 3 MB por arquivo.

```bash
# mp4 (H.264)
ffmpeg -i original.mp4 -t 12 -an -vf "scale=1280:720:flags=lanczos,fps=24" \
  -c:v libx264 -preset slow -profile:v high -pix_fmt yuv420p \
  -crf 26 -maxrate 1700k -bufsize 3400k -movflags +faststart hero.mp4

# webm (VP9)
ffmpeg -i original.mp4 -t 12 -an -vf "scale=1280:720:flags=lanczos,fps=24" \
  -c:v libvpx-vp9 -b:v 1100k -maxrate 1500k -crf 36 -row-mt 1 -pix_fmt yuv420p hero.webm

# poster (primeiro quadro)
ffmpeg -i original.mp4 -frames:v 1 -vf "scale=1280:720:flags=lanczos" -q:v 4 hero-poster.jpg
```

## Como o site usa

- O poster é a única coisa no HTML inicial. É ele que o navegador pinta primeiro, então o vídeo não atrasa o carregamento.
- O vídeo só é anexado depois que a página carrega e quando a seção está perto da tela. Ele toca mudo, em loop, e pausa quando sai da tela.
- Com "reduzir movimento" ligado no aparelho, ou com economia de dados, o vídeo não é baixado e fica só o poster.
- Os arquivos ficam em `public/` por enquanto. A ideia é passar para o R2 da Cloudflare depois.
