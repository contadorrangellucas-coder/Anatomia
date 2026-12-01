# Atlas anatômico 3D — publicação estática

Versão de hospedagem do HTML fornecido. Interface original em inglês. 708 estruturas e 2.238.431 triângulos; dados preservados integralmente. Não requer npm, Node.js, Supabase ou CDN.

## Cloudflare Pages
1. Extraia o ZIP e envie o conteúdo (index.html, assets e demais arquivos) para a raiz de um repositório GitHub.
2. Em Cloudflare Pages, conecte o repositório e selecione a branch main.
3. Framework: None; comando de build: vazio; diretório de saída: `.` (raiz do repositório).
4. Publique. Opcionalmente configure um domínio personalizado.

## GitHub Pages
Settings > Pages > Deploy from a branch > main > / (root) > Save.

## Teste local
Na pasta extraída, execute `python -m http.server 8000` e abra http://localhost:8000.

## Licenças
Consulte ATTRIBUTION.md. A licença da geometria não concede automaticamente licença de redistribuição do código da interface. Obtenha autorização do autor antes da publicação pública. A adaptação separa CSS, código e dados, sem alterar a geometria. Os arquivos fonte enviados não incluem os JSON originais; esta distribuição utiliza o bundle já compilado do HTML fornecido.
