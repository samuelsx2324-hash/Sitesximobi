# SX ImobiVision — publicação no Netlify

## Opção 1: arrastar e soltar
1. Entre no Netlify e abra **Add new site → Deploy manually**.
2. Arraste a pasta completa `sx-imobivision-site` ou o conteúdo descompactado do ZIP.
3. Após o deploy, acesse **Site configuration → Change site name** e escolha o endereço desejado.
4. Em **Forms**, confirme se os formulários `diagnostico`, `contato` e `parceiros` foram detectados.
5. Faça um envio de teste em cada formulário.

## Opção 2: GitHub
1. Crie um repositório e envie todos os arquivos desta pasta.
2. No Netlify, selecione **Import an existing project**.
3. Conecte o repositório.
4. Build command: deixe vazio.
5. Publish directory: `.`
6. Publique.

## Ajustes antes de divulgar
- Troque as imagens de demonstração do portfólio por trabalhos próprios e autorizados.
- Atualize o domínio em `sitemap.xml` e `robots.txt` quando souber o endereço final.
- Confira WhatsApp: `5511971249331` no arquivo `assets/js/script.js`.
- Confira e-mail: `samuel.sxestg@gmail.com` nos arquivos HTML.
- Adicione favicon e imagem de compartilhamento quando tiver as versões finais da identidade.
- Ative as notificações dos formulários no painel do Netlify.

## Estrutura
- `index.html`: página inicial completa.
- `servicos.html`, `portfolio.html`, `planos.html`, `parceiros.html`, `contato.html`.
- `ia-transparencia.html`: o que a IA pode e não pode alterar.
- `privacidade.html`, `obrigado.html`, `404.html`.
- `assets/css/styles.css`: identidade visual e responsividade.
- `assets/js/script.js`: comparadores, calculadora, menu e WhatsApp.
- `netlify.toml`, `_redirects`, `sitemap.xml`, `robots.txt`.

## Observação sobre as imagens
A versão inicial utiliza imagens demonstrativas carregadas do Unsplash. Para fortalecer a credibilidade e evitar qualquer confusão, substitua-as por materiais próprios assim que tiver os primeiros projetos autorizados. Virtual staging deve permanecer identificado como simulação ilustrativa.
