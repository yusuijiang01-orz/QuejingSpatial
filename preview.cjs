'use strict';

const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { spawn } = require('node:child_process');
const root = fs.realpathSync(__dirname);
const port = process.argv[2] === '--tunnel' ? 34974 : 8765;
const localURL = 'http://127.0.0.1:' + port + '/';
const allowed = /^\/(?:(?:index|studio|play|live|mark)\.html|sw\.js|(?:style|studio|studio-view|live)\.css|assets\/sound\/[\w-]+\.mp3|models\/(?:(?:Floor|Tabletop)(?:Blue|Green)?\.usdz|(?:ar|mark)\.svg)|js\/[\w-][\w.-]*\.js|vendor\/(?:vision_bundle\.mjs|hand_landmarker\.task|wasm\/[\w-][\w.-]*\.(?:wasm|js)))$/;
const mime = {
  '.usdz':'model/vnd.usdz+zip',
  '.svg':'image/svg+xml',
  '.mp3':'audio/mpeg',
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.wasm': 'application/wasm',
  '.task': 'application/octet-stream'
};

async function serve(req, res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  // no-store：禁止 Cloudflare 边缘与浏览器 HTTP 缓存留存（本地缓存交给 Service Worker），
  // 否则边缘节点会把旧构建缓存数小时，导致更新到不了用户。
  res.setHeader('Cache-Control', 'no-store');
  if (!['GET', 'HEAD'].includes(req.method)) {
    return res.writeHead(405, {Allow: 'GET, HEAD'}).end();
  }
  // Match the raw path before any decoding or dot-segment normalization.
  let url = req.url.split('?')[0];
  if (url === '/') url = '/index.html';
  if (!allowed.test(url)) return res.writeHead(404).end();
  const file = path.join(root, url.slice(1));
  try {
    // Reject symbolic links and redirected parent directories.
    if (await fs.promises.realpath(file) !== file) return res.writeHead(404).end();
    const stat = await fs.promises.stat(file);
    if (!stat.isFile()) return res.writeHead(404).end();
    // 协商缓存：Service Worker 与浏览器都用 ETag 复核，更新后立刻失效。
    const etag = 'W/"' + stat.size + '-' + Math.floor(stat.mtimeMs) + '"';
    if (req.headers['if-none-match'] === etag) {
      res.writeHead(304, { ETag: etag });
      return res.end();
    }
    const headers = {
      'Content-Type': mime[path.extname(file)],
      'Content-Length': stat.size,
      ETag: etag
    };
    let start=0, end=stat.size-1, status=200;
    if (file.endsWith('.usdz')) {
      headers['Accept-Ranges']='bytes';
      const r=req.headers.range;
      if (r) {
        const m=/^bytes=(\d*)-(\d*)$/.exec(r);
        if (!m || !(m[1]||m[2])) return res.writeHead(416,{'Content-Range':'bytes */'+stat.size}).end();
        if (m[1]) {
          start=Number(m[1]);
          if (m[2]) end=Math.min(end,Number(m[2]));
        } else start=Math.max(0,stat.size-Number(m[2]));
        if (start>end) return res.writeHead(416,{'Content-Range':'bytes */'+stat.size}).end();
        headers['Content-Range']='bytes '+start+'-'+end+'/'+stat.size;
        headers['Content-Length']=end-start+1;
        status=206;
      }
    }
    res.writeHead(status,headers);
    if (req.method === 'HEAD') return res.end();
    const stream = fs.createReadStream(file,{start,end});
    res.on('close', () => stream.destroy());
    stream.on('error', () => res.destroy());
    stream.pipe(res);
  } catch {
    res.writeHead(404).end();
  }
}

function start(args) {
  const open = args.length === 1 && args[0] === '--open';
  const lan = args.length === 4 && (
    (args[0] === '--cert' && args[2] === '--key') ||
    (args[0] === '--key' && args[2] === '--cert')
  ) && [args[1], args[3]].every(s => s && !s.startsWith('--'));
  if (args.length && !open && !lan && args[0] !== '--tunnel') {
    throw new Error('用法：node preview.cjs [--open | --cert <证书.pem> --key <私钥.pem>]');
  }
  const server = lan ? require('node:https').createServer({
    cert: fs.readFileSync(args[args.indexOf('--cert') + 1]),
    key: fs.readFileSync(args[args.indexOf('--key') + 1])
  }, serve) : require('node:http').createServer(serve);

  server.on('error', err => {
    console.error(err.code === 'EADDRINUSE' ? '端口 8765 已被占用，请先关闭已有预览。' : err.message);
    process.exitCode = 1;
  });
  server.listen(port, lan ? '0.0.0.0' : '127.0.0.1', () => {
    console.log('雀境 AR 预览已启动，按 Ctrl+C 停止。');
    if (lan) {
      console.log('正在监听所有 IPv4 接口。请仅在可信局域网使用。');
      console.log('同一网络的 iPhone 可尝试以下地址。证书须受 iPhone 信任，且 SAN 包含访问的 IP 或对应域名。');
      for (const nic of Object.values(os.networkInterfaces()).flat()) {
        if (!nic.internal && (nic.family === 'IPv4' || nic.family === 4)) {
          console.log('https://' + nic.address + ':8765/');
        }
      }
      return;
    }
    console.log(localURL);
    if (!open) return;
    const [program, ...params] = process.platform === 'win32'
      ? [path.join(process.env.SystemRoot, 'System32', 'rundll32.exe'), 'url.dll,FileProtocolHandler', localURL]
      : [process.platform === 'darwin' ? 'open' : 'xdg-open', localURL];
    spawn(program, params, {stdio: 'ignore', windowsHide: true})
      .on('error', () => console.error('请手动打开 ' + localURL));
  });
}

try {
  start(process.argv.slice(2));
} catch (err) {
  console.error('启动失败：' + err.message);
  process.exitCode = 1;
}



