import { FileText, ImageIcon } from 'lucide-react';

const TYPE_STYLES = {
  text: 'border-sky-200 bg-sky-50 text-sky-700',
  image: 'border-fuchsia-200 bg-fuchsia-50 text-fuchsia-700',
};

function GenerationTypeBadge({ type }) {
  const code = (type || 'text').toLowerCase();
  const styles = TYPE_STYLES[code] || TYPE_STYLES.text;
  const Icon = code === 'image' ? ImageIcon : FileText;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-wider ${styles}`}
    >
      <Icon className="h-3 w-3" />
      {code}
    </span>
  );
}

export default GenerationTypeBadge;
