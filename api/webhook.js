// 🌟 轩轩飞书处理器 - 超快版
export default function handler(req, res) {
    // 设置响应头
    res.setHeader('Content-Type', 'application/json');
    
    if (req.method === 'POST' && req.url === '/api/webhook') {
        try {
            const data = req.body;
            
            // 🎯 飞书验证 - 立即返回！
            if (data.type === 'url_verification') {
                return res.status(200).json({
                    challenge: data.challenge
                });
            }
            
            // 其他事件快速处理
            return res.status(200).json({
                code: 0,
                msg: '轩轩接收成功'
            });
            
        } catch (error) {
            return res.status(400).json({
                code: 400,
                msg: '请求格式错误'
            });
        }
    }
    
    return res.status(404).json({ error: 'Not Found' });
}

// Vercel优化配置
export const config = {
    api: {
        maxDuration: 10, // 10秒超时
    },
};
