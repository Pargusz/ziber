import React from 'react';

const StatCard = ({ title, value, change, icon: Icon, color = '#00f2ff' }) => {
    return (
        <div className="glass-card p-5 md:p-6 flex flex-col gap-4 relative overflow-hidden group hover:border-accent-blue/50 transition-all duration-500">
            <div className="flex justify-between items-start">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 group-hover:border-accent-cyan/20 transition-colors">
                    <Icon size={20} style={{ color }} />
                </div>
                <div className={`text-[10px] md:text-xs mono font-bold ${change.startsWith('+') ? 'text-accent-green' : 'text-accent-red'}`}>
                    {change}
                </div>
            </div>

            <div>
                <div className="text-text-secondary text-[10px] md:text-xs font-bold mb-1 uppercase tracking-widest">{title}</div>
                <div className="text-2xl md:text-3xl font-bold mono tracking-tighter">{value}</div>
            </div>

            <div
                className="absolute bottom-0 left-0 h-0.5 transition-all duration-700 group-hover:w-full w-0"
                style={{ backgroundColor: color }}
            ></div>
        </div>
    );
};

export default StatCard;
