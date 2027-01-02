/* Só roda quando o endereço pedido não é um arquivo do site (os arquivos saem direto, sem passar por aqui).
   Faz o que o GitHub Pages faz: "/" e "/robin-hood/" abrem o index.html da pasta; "/robin-hood" ganha a barra. */
export default {
    async fetch(req, env) {
        const url = new URL(req.url);
        const pasta = url.pathname.endsWith('/');
        const ultimo = url.pathname.split('/').pop();
        if (!pasta && ultimo.includes('.')) return new Response('Página não encontrada', { status: 404 });

        const indice = new URL(url.pathname + (pasta ? '' : '/') + 'index.html', url.origin);
        const res = await env.ASSETS.fetch(new Request(indice, req));
        if (res.status === 404) return new Response('Página não encontrada', { status: 404 });
        if (pasta) return res;

        // Caminho relativo à origem, sem barras duplas no começo: nunca leva para outro site
        const destino = '/' + url.pathname.replace(/^\/+/, '') + '/' + url.search;
        return new Response(null, { status: 301, headers: { Location: destino } });
    }
};
