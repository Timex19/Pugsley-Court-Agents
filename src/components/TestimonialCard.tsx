export function TestimonialCard({ quote, author, role }: { quote: string; author: string; role?: string }) {
  return (
    <div className="bg-white border border-stone rounded-lg p-6 shadow-sm">
      <blockquote className="text-charcoal-light/80 italic leading-relaxed">"{quote}"</blockquote>
      <div className="mt-4 flex items-center gap-3">
        <div className="h-10 w-10 rounded-full bg-stone/20 flex items-center justify-center text-navy font-medium">{author.split(' ').map(n=>n[0]).slice(0,2).join('')}</div>
        <div>
          <div className="text-sm font-medium text-navy">{author}</div>
          {role && <div className="text-xs text-charcoal-light/60">{role}</div>}
        </div>
      </div>
    </div>
  );
}
