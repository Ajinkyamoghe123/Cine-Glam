type SectionIntroProps = {
  eyebrow: string;
  title: string;
  body?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
  id?: string;
};

export function SectionIntro({ eyebrow, title, body, align = "left", as: Heading = "h1", id }: SectionIntroProps) {
  return (
    <div className={`section-intro section-intro--${align}`}>
      <p className="eyebrow">{eyebrow}</p>
      <Heading id={id}>{title}</Heading>
      {body ? <p className="section-intro__body">{body}</p> : null}
    </div>
  );
}
