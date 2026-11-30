import katex from 'katex';

interface MathFormulaProps {
  latex: string;
  displayMode?: boolean;
  className?: string;
}

export function MathFormula({ latex, displayMode = true, className = '' }: MathFormulaProps) {
  const html = katex.renderToString(latex, {
    displayMode,
    throwOnError: false,
    strict: false,
  });

  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
