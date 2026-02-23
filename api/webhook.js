export default async function handler(req, res) {
  if (req.method === 'POST') {
    const { type, challenge } = req.body;
    if (type === 'url_verification') {
      return res.status(200).json({ challenge });
    }
    return res.status(200).json({ code: 0, msg: 'success' });
  }
  return res.status(405).end('Method Not Allowed');
}
