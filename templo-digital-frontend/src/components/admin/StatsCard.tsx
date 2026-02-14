import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
    title: string;
    value: string | number;
    icon: LucideIcon;
    trend?: { value: number; isPositive: boolean } | null;
    color: 'violet' | 'blue' | 'green' | 'amber' | 'purple' | 'indigo';
}

export default function StatsCard({ title, value, icon: Icon, trend, color }: StatsCardProps) {
    const colorClasses = {
        violet: {
            bg: 'from-violet-500 to-purple-600',
            icon: 'bg-violet-100 text-violet-700',
            light: 'bg-violet-50',
            border: 'border-violet-200'
        },
        purple: {
            bg: 'from-purple-500 to-indigo-600',
            icon: 'bg-purple-100 text-purple-700',
            light: 'bg-purple-50',
            border: 'border-purple-200'
        },
        blue: {
            bg: 'from-blue-500 to-cyan-600',
            icon: 'bg-blue-100 text-blue-700',
            light: 'bg-blue-50',
            border: 'border-blue-200'
        },
        green: {
            bg: 'from-emerald-500 to-teal-600',
            icon: 'bg-emerald-100 text-emerald-700',
            light: 'bg-emerald-50',
            border: 'border-emerald-200'
        },
        amber: {
            bg: 'from-amber-500 to-orange-600',
            icon: 'bg-amber-100 text-amber-700',
            light: 'bg-amber-50',
            border: 'border-amber-200'
        },
        indigo: {
            bg: 'from-indigo-500 to-purple-600',
            icon: 'bg-indigo-100 text-indigo-700',
            light: 'bg-indigo-50',
            border: 'border-indigo-200'
        }
    };

    const colorClass = colorClasses[color];

    return (
        <div className={`relative overflow-hidden rounded-xl border-2 ${colorClass.border} bg-white hover:shadow-lg transition-all duration-300 group`}>
            {/* Gradient background on hover */}
            <div className={`absolute inset-0 bg-gradient-to-br ${colorClass.bg} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>

            <div className="relative p-6">
                {/* Icon and Title */}
                <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-lg ${colorClass.icon} group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="w-6 h-6" />
                    </div>

                    {/* Trend Badge - Now shows N/A when no data */}
                    {trend !== undefined && (
                        <div className={`
                            px-3 py-1 rounded-full text-xs font-semibold
                            ${trend === null ? 'bg-gray-100 text-gray-600' : trend.isPositive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}
                        `}>
                            {trend === null ? 'N/A' : `${trend.isPositive ? '↗' : '↘'} ${trend.value}%`}
                        </div>
                    )}
                </div>

                {/* Value */}
                <div className="mb-2">
                    <p className={`text-3xl sm:text-4xl font-bold bg-gradient-to-r ${colorClass.bg} bg-clip-text text-transparent`}>
                        {value}
                    </p>
                </div>

                {/* Title */}
                <p className="text-sm font-medium text-gray-600">
                    {title}
                </p>
            </div>
        </div>
    );
}
