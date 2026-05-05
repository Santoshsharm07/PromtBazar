import Link from "next/link";
import { Category } from "@/types";
import { Zap, Image as ImageIcon, FileText, Briefcase, GraduationCap, Globe, Video, Utensils, Home, BookOpen } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  "small-business": <Briefcase className="w-6 h-6 text-primary" />,
  "image-generation": <ImageIcon className="w-6 h-6 text-primary" />,
  "instagram-captions": <Zap className="w-6 h-6 text-primary" />,
  "job-seekers": <FileText className="w-6 h-6 text-primary" />,
  "students": <GraduationCap className="w-6 h-6 text-primary" />,
  "hindi-hinglish": <Globe className="w-6 h-6 text-primary" />,
  "youtube-scripts": <Video className="w-6 h-6 text-primary" />,
  "restaurant-marketing": <Utensils className="w-6 h-6 text-primary" />,
  "real-estate": <Home className="w-6 h-6 text-primary" />,
  "tutors": <BookOpen className="w-6 h-6 text-primary" />,
};

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link href={`/category/${category.slug}`} className="block group">
      <div className="glass-card p-6 h-full border-slate-200 hover:border-primary/40 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
          {iconMap[category.slug] || <FileText className="w-6 h-6 text-primary" />}
        </div>
        <h3 className="font-heading font-semibold text-lg text-slate-900 mb-2 group-hover:text-primary transition-colors">{category.name}</h3>
        <p className="text-sm text-slate-500 leading-relaxed">{category.description}</p>
      </div>
    </Link>
  );
}
