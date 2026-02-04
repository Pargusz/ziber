import React, { useState, useEffect } from 'react';
import { ShieldAlert, ExternalLink, RefreshCw, Clock } from 'lucide-react';
import { collection, query, orderBy, limit, onSnapshot, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

const NewsFeed = () => {
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [lastUpdate, setLastUpdate] = useState(new Date());

    // Gerçek Siber Güvenlik Haberlerini Çekme (Bot Simülasyonu / RSS-to-JSON)
    const fetchLiveNews = async () => {
        try {
            setLoading(true);
            // RSS2JSON servisi kullanarak The Hacker News veya benzeri bir kaynaktan veri çekme
            const rssUrls = [
                'https://api.rss2json.com/v1/api.json?rss_url=https://thehackernews.com/rss.xml',
                'https://api.rss2json.com/v1/api.json?rss_url=https://www.bleepingcomputer.com/feed/'
            ];

            const response = await fetch(rssUrls[0]);
            const data = await response.json();

            if (data.status === 'ok') {
                const formattedNews = data.items.map((item, index) => ({
                    id: item.guid || index,
                    title: item.title,
                    time: new Date(item.pubDate).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
                    severity: index < 2 ? 'Kritik' : (index < 5 ? 'Yüksek' : 'Orta'),
                    url: item.link,
                    source: 'The Hacker News'
                }));
                setNews(formattedNews);
                setLastUpdate(new Date());
            }
        } catch (error) {
            console.error("Haberler çekilemedi:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLiveNews();
        // Bot Simülasyonu: Her 5 dakikada bir otomatik yenileme
        const interval = setInterval(fetchLiveNews, 300000);
        return () => clearInterval(interval);
    }, []);

    const getSeverityColor = (sev) => {
        switch (sev) {
            case 'Kritik': return '#ff3366';
            case 'Yüksek': return '#ff6600';
            default: return '#00f2ff';
        }
    };

    return (
        <div className="glass-card p-5 md:p-6 h-full flex flex-col min-h-[500px]">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg md:text-xl font-bold flex items-center gap-2 uppercase tracking-tighter">
                    <ShieldAlert size={20} className="text-accent-red" />
                    İSTİHBARAT AKIŞI
                </h3>
                <div className="flex items-center gap-2">
                    <span className="text-[10px] mono text-text-secondary hidden sm:inline">OTOMATİK_BOT: AKTİF</span>
                    {loading ? <RefreshCw size={14} className="text-accent-cyan animate-spin" /> : <Clock size={14} className="text-accent-green" />}
                </div>
            </div>

            <div className="flex-1 overflow-y-auto pr-2 space-y-4 h-[500px] xl:h-[600px]">
                {news.length > 0 ? news.map(item => (
                    <div
                        key={item.id}
                        onClick={() => window.open(item.url, '_blank')}
                        className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-accent-cyan/30 transition-all cursor-pointer group hover:bg-white/10"
                    >
                        <div className="flex justify-between items-start mb-2">
                            <span
                                className="text-[9px] uppercase mono px-2 py-0.5 rounded border leading-none font-bold"
                                style={{ borderColor: getSeverityColor(item.severity), color: getSeverityColor(item.severity) }}
                            >
                                {item.severity}
                            </span>
                            <span className="text-[10px] text-text-secondary mono">{item.time}</span>
                        </div>
                        <p className="text-xs md:text-sm font-semibold pr-4 leading-relaxed line-clamp-2">{item.title}</p>
                        <div className="mt-2 flex items-center justify-between">
                            <span className="text-[9px] mono text-text-secondary">{item.source}</span>
                            <div className="flex items-center gap-1 text-[10px] text-accent-cyan opacity-0 group-hover:opacity-100 transition-opacity font-bold">
                                <ExternalLink size={10} />
                                KAYNAĞI_AÇ
                            </div>
                        </div>
                    </div>
                )) : (
                    <div className="flex flex-col items-center justify-center h-full text-text-secondary gap-4">
                        <RefreshCw size={32} className="animate-spin text-accent-cyan opacity-20" />
                        <p className="text-xs mono">HABERLER ÇEKİLİYOR...</p>
                    </div>
                )}
            </div>

            <div className="mt-4 pt-4 border-t border-border flex justify-between items-center">
                <span className="text-[9px] mono text-text-secondary">SON GÜNCELLEME: {lastUpdate.toLocaleTimeString()}</span>
                <button
                    onClick={fetchLiveNews}
                    className="text-accent-cyan text-[10px] mono font-bold hover:underline"
                >
                    ŞİMDİ YENİLE
                </button>
            </div>
        </div>
    );
};

export default NewsFeed;
