export default async function handler(req, res) {
  // 只允许 POST 请求
  if (req.method !== 'POST') {
    return res.status(405).end('Method Not Allowed');
  }

  try {
    // 确保能正确解析 JSON 体
    const { type, challenge } = req.body;

    // 处理 URL 验证
    if (type === 'url_verification') {
      return res.status(200).json({ challenge });
    }

    // 其他事件返回成功
    return res.status(200).json({ code: 0, msg: 'success' });
  } catch (error) {
    console.error('Error parsing request body:', error);
    return res.status(400).json({ error: 'Invalid request body' });
  }
}

// 添加配置，确保 Vercel 正确解析 body
export const config = {
  api: {
    bodyParser: true,
  },
};
