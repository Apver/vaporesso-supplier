export function BgCardTextV1({
  title,
  description,
  bgPcUrl,
  bgMbUrl,
  logoUrl,
  className,
  children,
}) {
  return (
    <div className={`ui-v1_card_sec ${className || ''}`}>
      <picture>
        {bgPcUrl ? (
          <source media="(min-width: 1024px)" srcSet={bgPcUrl} />
        ) : null}
        <img className="ui-v1_card_sec_image" src={bgMbUrl || bgPcUrl} alt="" />
      </picture>
      <div className="ui-v1_section_content">
        {logoUrl ? (
          <img
            className="ui-v1_section_content_logo"
            src={logoUrl}
            alt=""
          />
        ) : null}
        {title && <h2 className="ui-v1_section_content_title">{title}</h2>}
        {description && (
          <p className="ui-v1_section_content_description">{description}</p>
        )}
      </div>
      {children}
    </div>
  );
}
