// motion removed

interface ExperienceItemProps {
    title: string;
    company: string;
    period: string;
    description: string[];
}

const ExperienceItem = ({ title, company, period, description }: ExperienceItemProps) => {
    return (
        <div className="relative pl-8 pb-12 last:pb-0">
            {/* Timeline marker */}
            <div className="absolute left-0 top-1.5 w-3 h-3 rounded-full bg-blue-600 border-2 border-white ring-4 ring-blue-50" />
            <div className="absolute left-[5.5px] top-6 bottom-0 w-px bg-slate-200 last:hidden" />

            <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-bold outfit">{title}</h3>
                    <span className="text-sm font-medium text-slate-500 bg-slate-100 px-3 py-0.5 rounded-full">{period}</span>
                </div>
                <p className="text-sm font-semibold text-blue-600 uppercase tracking-wider">{company}</p>

                <ul className="mt-4 space-y-3">
                    {description.map((point, index) => (
                        <li key={index} className="text-sm text-slate-600 flex gap-3 leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-300 mt-2 flex-shrink-0" />
                            {point}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default ExperienceItem;
