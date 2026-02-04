import React, { useEffect, useState } from 'react';

const ThreatMap = () => {
    const [attacks, setAttacks] = useState([]);

    const hotspots = [
        { name: 'New York', x: 210, y: 145 },
        { name: 'London', x: 385, y: 120 },
        { name: 'Istanbul', x: 440, y: 145 },
        { name: 'Moscow', x: 480, y: 100 },
        { name: 'Beijing', x: 630, y: 150 },
        { name: 'Tokyo', x: 690, y: 155 },
        { name: 'São Paulo', x: 280, y: 280 },
        { name: 'Mumbai', x: 580, y: 210 },
        { name: 'Frankfurt', x: 405, y: 130 },
        { name: 'Sydney', x: 710, y: 310 },
        { name: 'Dubai', x: 510, y: 185 },
        { name: 'Paris', x: 395, y: 135 }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            const source = hotspots[Math.floor(Math.random() * hotspots.length)];
            const target = hotspots[Math.floor(Math.random() * hotspots.length)];

            if (source === target) return;

            const newAttack = {
                id: Math.random(),
                start: source,
                end: target,
                color: Math.random() > 0.6 ? '#ff003c' : '#00f2ff',
                isCritical: Math.random() > 0.7
            };

            setAttacks(prev => [...prev.slice(-25), newAttack]);
        }, 800);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="glass-card p-4 md:p-6 relative overflow-hidden h-[400px] md:h-[550px] w-full flex flex-col group bg-black/40">
            {/* Arka Plan Radyal Parlama */}
            <div className="absolute inset-0 bg-radial-gradient from-accent-blue/10 to-transparent pointer-events-none"></div>

            <div className="flex justify-between items-center mb-6 z-10 relative">
                <div className="flex flex-col">
                    <h3 className="text-sm md:text-xl font-bold flex items-center gap-2 tracking-tight">
                        <span className="w-2.5 h-2.5 rounded-full bg-accent-red shadow-[0_0_10px_#ff003c] animate-pulse"></span>
                        GLOBAL TEHDİT ANALİZİ
                    </h3>
                    <span className="text-[10px] text-accent-red font-black uppercase mono flex items-center gap-1">
                        <span className="inline-block w-1.5 h-1.5 bg-accent-red rounded-full animate-ping"></span>
                        CANLI ETKİLEŞİM İZLENİYOR
                    </span>
                </div>
                <div className="flex gap-4">
                    <div className="text-[9px] md:text-xs mono text-text-secondary border border-white/10 bg-white/5 px-3 py-1.5 rounded-lg flex items-center gap-2">
                        BAĞLANTI: <span className="text-accent-cyan animate-pulse">AKTİF</span>
                    </div>
                </div>
            </div>

            {/* HARİTA KATMANLARI */}
            <div className="relative flex-1 w-full h-full min-h-0">
                {/* 1. Katman: Dünya Haritası (Sabit Opasite) */}
                <div
                    className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')] bg-no-repeat bg-contain bg-center opacity-40 grayscale invert contrast-125 pointer-events-none"
                    style={{ mixBlendMode: 'screen' }}
                ></div>

                {/* 2. Katman: Sabit Noktalar */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice">
                    {hotspots.map((spot, i) => (
                        <circle key={i} cx={spot.x} cy={spot.y} r="1.5" fill="#fff" opacity="0.2" />
                    ))}
                </svg>

                {/* 3. Katman: Canlı Saldırılar ve Patlamalar (Full Opasite) */}
                <svg className="absolute inset-0 w-full h-full z-20" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice">
                    <defs>
                        <filter id="neonBlur" x="-50%" y="-50%" width="200%" height="200%">
                            <feGaussianBlur stdDeviation="3.5" result="blur" />
                            <feMerge>
                                <feMergeNode in="blur" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>
                        <filter id="heavyBlur" x="-50%" y="-50%" width="200%" height="200%">
                            <feGaussianBlur stdDeviation="7" result="blur" />
                            <feMerge>
                                <feMergeNode in="blur" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>
                    </defs>

                    {attacks.map(attack => (
                        <g key={attack.id}>
                            {/* KAVİSLİ SALDIRI HATTI */}
                            <path
                                d={`M ${attack.start.x} ${attack.start.y} Q ${(attack.start.x + attack.end.x) / 2} ${(attack.start.y + attack.end.y) / 2 - 80} ${attack.end.x} ${attack.end.y}`}
                                stroke={attack.color}
                                strokeWidth={attack.isCritical ? "2.5" : "1"}
                                fill="transparent"
                                strokeDasharray="1000"
                                strokeDashoffset="1000"
                                filter="url(#neonBlur)"
                            >
                                <animate
                                    attributeName="stroke-dashoffset"
                                    from="1000"
                                    to="0"
                                    dur="0.8s"
                                    fill="freeze"
                                />
                                <animate
                                    attributeName="opacity"
                                    values="0.9;0"
                                    begin="0.8s"
                                    dur="0.4s"
                                    fill="freeze"
                                />
                            </path>

                            {/* HEDEF PATLAMA EFEKTLERİ */}
                            <g transform={`translate(${attack.end.x}, ${attack.end.y})`}>
                                {/* Enerji Halkası */}
                                <circle r="0" fill="transparent" stroke={attack.color} strokeWidth="2.5" filter="url(#heavyBlur)">
                                    <animate
                                        attributeName="r"
                                        values="0;30"
                                        begin="0.75s"
                                        dur="0.6s"
                                        fill="freeze"
                                    />
                                    <animate
                                        attributeName="opacity"
                                        values="1;0"
                                        begin="0.75s"
                                        dur="0.6s"
                                        fill="freeze"
                                    />
                                </circle>

                                {/* Parlayan Çekirdek */}
                                <circle r="0" fill={attack.color} filter="url(#neonBlur)">
                                    <animate
                                        attributeName="r"
                                        values="0;10;6"
                                        begin="0.75s"
                                        dur="0.3s"
                                        fill="freeze"
                                    />
                                    <animate
                                        attributeName="opacity"
                                        values="1;0"
                                        begin="1.2s"
                                        dur="0.5s"
                                        fill="freeze"
                                    />
                                </circle>

                                {/* Genişleyen Şok Dalgası */}
                                <circle r="0" fill="transparent" stroke={attack.color} strokeWidth="1" opacity="0.6">
                                    <animate
                                        attributeName="r"
                                        values="0;50"
                                        begin="0.75s"
                                        dur="1.2s"
                                        fill="freeze"
                                    />
                                    <animate
                                        attributeName="opacity"
                                        values="0.6;0"
                                        begin="0.75s"
                                        dur="1.2s"
                                        fill="freeze"
                                    />
                                </circle>
                            </g>
                        </g>
                    ))}
                </svg>
            </div>

            {/* ALT İSTATİSTİKLER */}
            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-white/10 pt-4 z-10 relative">
                <div className="flex flex-col">
                    <span className="text-[8px] mono text-text-secondary uppercase">Saldırı_Freakansı</span>
                    <span className="text-[10px] mono text-accent-red font-black">YÜKSEK_RİSK</span>
                </div>
                <div className="flex flex-col">
                    <span className="text-[8px] mono text-text-secondary uppercase">Tespit_Edilen</span>
                    <span className="text-[10px] mono text-accent-cyan font-black">8,421 / GÜN</span>
                </div>
                <div className="flex flex-col">
                    <span className="text-[8px] mono text-text-secondary uppercase">İzleme_Ağı</span>
                    <span className="text-[10px] mono text-white font-black">72 GLOBAL NODE</span>
                </div>
                <div className="flex items-center justify-end gap-3 font-bold">
                    <div className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#ff003c] shadow-[0_0_8px_#ff003c]"></div>
                        <span className="text-[9px] mono text-text-secondary">KRİTİK</span>
                    </div>
                </div>
            </div>

            {/* RADAR TARAMA */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden h-full w-full">
                <div className="w-full h-24 bg-gradient-to-b from-transparent via-accent-cyan/10 to-transparent absolute -translate-y-full animate-[scanline_6s_linear_infinite]"></div>
            </div>
        </div>
    );
};

export default ThreatMap;
