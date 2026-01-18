// React removed

interface SectionHeaderProps {
    title: string;
    subtitle?: string;
    centered?: boolean;
}

const SectionHeader = ({ title, subtitle, centered = false }: SectionHeaderProps) => {
    return (
        <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
            <h2 className="text-3xl md:text-4xl font-bold outfit mb-4">{title}</h2>
            {subtitle && (
                <p className="text-slate-500 max-w-2xl text-lg leading-relaxed">
                    {centered ? <span className="mx-auto block">{subtitle}</span> : subtitle}
                </p>
            )}
            <div className={`w-20 h-1 bg-blue-600 rounded-full mt-6 ${centered ? 'mx-auto' : ''}`} />
        </div>
    );
};

export default SectionHeader;
