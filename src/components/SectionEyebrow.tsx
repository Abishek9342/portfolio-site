type Props = {
  label: string;
};

export function SectionEyebrow({ label }: Props) {
  return (
    <span className="eyebrow">
      {label}
      <span className="eyebrow-rule" aria-hidden="true" />
    </span>
  );
}
