// motion removed
import { ExternalLink, Database } from 'lucide-react';

interface ProjectCardProps {
    title: string;
    problem: string;
    tools: string[];
    impact: string;
    dataset: string;
    link?: string;
}

const ProjectCard = ({ title, problem, tools, impact, dataset, link }: ProjectCardProps) => {
    return (
        <div className="card h-full flex flex-col">
            <div className="flex items-center gap-2 mb-4">
                <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                    <Database size={20} />
                </div>
                <h3 className="text-xl font-bold outfit">{title}</h3>
            </div>

            <div className="space-y-4 flex-grow">
                <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Problem</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">{problem}</p>
                </div>

                <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Dataset</h4>
                    <p className="text-sm text-slate-600 font-medium">{dataset}</p>
                </div>

                <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Business Impact</h4>
                    <p className="text-sm text-blue-600 font-semibold">{impact}</p>
                </div>

                <div className="pt-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Tools Used</h4>
                    <div className="flex flex-wrap">
                        {tools.map((tool) => (
                            <span key={tool} className="tag">{tool}</span>
                        ))}
                    </div>
                </div>
            </div>

            {link && (
                <div className="mt-8 pt-4 border-t border-slate-100">
                    <a
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-700"
                    >
                        Review Project Insights <ExternalLink size={14} />
                    </a>
                </div>
            )}
        </div>
    );
};

export default ProjectCard;
