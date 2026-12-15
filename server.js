const WebSocket = require('ws');
const port = process.env.PORT || 8080;
const wss = new WebSocket.Server({ port });

let mcSocket = null;

wss.on('connection', (ws, req) => {
  // URLの末尾に ?type=mc がついていればマイクラ側と判定
  const isMc = req.url && req.url.includes('type=mc');

  if (isMc) {
    mcSocket = ws;
    console.log('マイクラ教育版が接続しました');
    ws.on('close', () => {
      console.log('マイクラ教育版が切断しました');
      mcSocket = null;
    });
  } else {
    console.log('操作用Webサイトが接続しました');
    ws.on('message', (data) => {
      // Webサイトから届いたコマンドJSONをそのままマイクラへ転送
      if (mcSocket && mcSocket.readyState === WebSocket.OPEN) {
        mcSocket.send(data.toString());
      }
    });
  }
});

console.log(`Server running on port ${port}`);
