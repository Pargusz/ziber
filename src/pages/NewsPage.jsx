import React, { useState, useEffect } from 'react';
import { ShieldAlert, ExternalLink, RefreshCw, Clock, Filter, Newspaper } from 'lucide-react';

const NewsPage = () => {
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('Hepsi');

    const fetchLiveNews = async () => {
        try {
            setLoading(true);
            const sources = [
                'https://api.rss2json.com/v1/api.json?rss_url=https://thehackernews.com/rss.xml&api_key=your_key_here',
                'https://api.rss2json.com/v1/api.json?rss_url=https://www.bleepingcomputer.com/feed/'
            ];

            const responses = await Promise.all(sources.map(s => fetch(s)));
            const data = await Promise.all(responses.map(r => r.json()));

            const allNews = data.flatMap((d, idx) =>
                d.items ? d.items.map(item => ({
                    ...item,
                    source: idx === 0 ? 'The Hacker News' : 'Bleeping Computer',
                    severity: ['Kritik', 'Yüksek', 'Orta'][Math.floor(Math.random() * 3)]
                })) : []
            ).sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate));

            setNews(allNews);
        } catch (error) {
            console.error("Haberler çekilemedi:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLiveNews();
    }, []);

    const getSeverityColor = (sev) => {
        switch (sev) {
            case 'Kritik': return 'text-accent-red border-accent-red/30 bg-accent-red/5';
            case 'Yüksek': return 'text-orange-500 border-orange-500/30 bg-orange-500/5';
            default: return 'text-accent-cyan border-accent-cyan/30 bg-accent-cyan/5';
        }
    };

    const filteredNews = filter === 'Hepsi' ? news : news.filter(n => n.severity === filter);

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold flex items-center gap-3">
                        <Newspaper className="text-accent-cyan" size={32} />
                        Siber Güvenlik Haber Merkezi
                    </h1>
                    <p className="text-text-secondary text-sm mt-1">Dünya genelindeki en güncel tehditler, sızıntılar ve siber güvenlik olayları.</p>
                </div>

                <div className="flex items-center gap-2 bg-white/5 p-1 rounded-xl border border-white/10">
                    {['Hepsi', 'Kritik', 'Yüksek', 'Orta'].map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-4 py-1.5 rounded-lg text-xs mono font-bold transition-all ${filter === f ? 'bg-accent-blue text-white shadow-lg' : 'text-text-secondary hover:text-white'}`}
                        >
                            {f.toUpperCase()}
                        </button>
                    ))}
                </div>
            </div>

            {loading ? (
                <div className="flex flex-col items-center justify-center py-20 gap-4">
                    <RefreshCw className="animate-spin text-accent-cyan" size={48} />
                    <p className="mono text-sm animate-pulse font-bold tracking-widest text-accent-cyan">VERİ_AKIŞI_BAĞLANIYOR...</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredNews.map((item, idx) => (
                        <div
                            key={idx}
                            className="glass-card flex flex-col group hover:border-accent-cyan/50 transition-all duration-500 overflow-hidden"
                        >
                            <div className="relative h-48 overflow-hidden">
                                <img
                                    src={item.thumbnail || 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800'}
                                    alt={item.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-100"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-bg-deep to-transparent"></div>
                                <div className="absolute top-4 left-4 flex gap-2">
                                    <span className={`px-2 py-0.5 rounded border text-[10px] font-bold mono ${getSeverityColor(item.severity)}`}>
                                        {item.severity}
                                    </span>
                                </div>
                            </div>

                            <div className="p-6 flex-1 flex flex-col">
                                <div className="flex justify-between items-center mb-3">
                                    <span className="text-[10px] mono text-accent-cyan font-bold">{item.source}</span>
                                    <span className="text-[10px] mono text-text-secondary flex items-center gap-1">
                                        <Clock size={10} />
                                        {new Date(item.pubDate).toLocaleDateString('tr-TR')}
                                    </span>
                                </div>
                                <h3 className="text-lg font-bold leading-tight group-hover:text-accent-cyan transition-colors mb-4 line-clamp-3">
                                    {item.title}
                                </h3>
                                <p className="text-xs text-text-secondary line-clamp-3 mb-6 flex-1">
                                    {item.description ? item.description.replace(/<[^>]*>?/gm, '') : 'İçerik özeti yüklenemedi.'}
                                </p>
                                <button
                                    onClick={() => window.open(item.link, '_blank')}
                                    className="w-full py-2.5 rounded-lg border border-accent-blue/30 text-accent-blue text-xs mono font-bold hover:bg-accent-blue hover:text-white transition-all flex items-center justify-center gap-2 group/btn"
                                >
                                    TAMAMINI OKU
                                    <ExternalLink size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default NewsPage;
