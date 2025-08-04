
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: './',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 5113, hash: '53f8510101d98b7f3556e5cfde578b702514eca88ba9dd9fa133a64335f039f7', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1001, hash: '267497a91773eda3581bcd7d617265ff8df8e22a2d68f6ebec66581f1acf75f7', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 22278, hash: '683438954766dd9114a54aeb8c6ec6ba2284ff221c3be6297ff1a8d59c249a7e', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-I7BT6UMW.css': {size: 315721, hash: 'SZyK8C2a8yI', text: () => import('./assets-chunks/styles-I7BT6UMW_css.mjs').then(m => m.default)}
  },
};
