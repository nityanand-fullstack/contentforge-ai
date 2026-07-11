import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

function MarkdownContent({ text }) {
  return (
    <div className="prose-output rounded-xl bg-slate-50 p-5 text-sm leading-relaxed text-slate-800">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: (props) => (
            <h1 className="mb-3 mt-1 text-xl font-semibold text-slate-900" {...props} />
          ),
          h2: (props) => (
            <h2 className="mb-2 mt-4 text-lg font-semibold text-slate-900" {...props} />
          ),
          h3: (props) => (
            <h3 className="mb-2 mt-3 text-base font-semibold text-slate-900" {...props} />
          ),
          p: (props) => <p className="mb-3 last:mb-0" {...props} />,
          ul: (props) => <ul className="mb-3 ml-5 list-disc space-y-1" {...props} />,
          ol: (props) => <ol className="mb-3 ml-5 list-decimal space-y-1" {...props} />,
          li: (props) => <li className="leading-relaxed" {...props} />,
          strong: (props) => (
            <strong className="font-semibold text-slate-900" {...props} />
          ),
          em: (props) => <em className="italic" {...props} />,
          a: (props) => (
            <a
              className="text-indigo-600 underline-offset-2 hover:underline"
              target="_blank"
              rel="noreferrer"
              {...props}
            />
          ),
          code: (props) => (
            <code
              className="rounded bg-slate-200 px-1 py-0.5 font-mono text-xs"
              {...props}
            />
          ),
          blockquote: (props) => (
            <blockquote
              className="my-3 border-l-4 border-indigo-200 pl-4 italic text-slate-600"
              {...props}
            />
          ),
        }}
      >
        {text}
      </ReactMarkdown>
    </div>
  );
}

export default MarkdownContent;
