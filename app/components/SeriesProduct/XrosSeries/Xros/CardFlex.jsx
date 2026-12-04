import {useMemo} from 'react';

/** PC：长度为 3 的整数倍 → 3 列；否则为 2 的整数倍 → 2 列；否则 1 列 */
function getCardFlexDesktopColumns(length) {
  if (length <= 0) return 1;
  if (length % 3 === 0) return 3;
  if (length % 2 === 0) return 2;
  return 1;
}

export function CardFlex({title, description, dataList = [], className = ''}) {
  const desktopCols = useMemo(
    () => getCardFlexDesktopColumns(dataList.length),
    [dataList.length],
  );

  if (!dataList.length) {
    return (
      <div className={`ui-v1_card_flex ${className || ''}`}>
        {title ? <h2 className="ui-v1_card_flex_title">{title}</h2> : null}
        {description ? (
          <p className="ui-v1_card_flex_description">{description}</p>
        ) : null}
      </div>
    );
  }

  return (
    <div className={`ui-v1_card_flex ${className}`}>
      {title ? <h2 className="ui-v1_card_flex_title">{title}</h2> : null}
      {description ? (
        <p className="ui-v1_card_flex_description">{description}</p>
      ) : null}
      <div
        className={`ui-v1_card_flex_list ui-v1_card_flex_list--cols-${desktopCols}`}
      >
        {dataList.map((item, index) => (
          <div
            key={item.id ?? `card-flex-${index}`}
            className="ui-v1_card_flex_item"
          >
            <picture>
              {item.pcUrl ? (
                <source media="(min-width: 1024px)" srcSet={item.pcUrl} />
              ) : null}
              <img
                className="ui-v1_card_flex_item_image"
                src={item.mbUrl || item.pcUrl || item.imgUrl}
                alt={item.imgAlt ?? ''}
              />
            </picture>
            {item.title ? (
              <h3 className="ui-v1_card_flex_item_title">{item.title}</h3>
            ) : null}
            {item.description ? (
              <p className="ui-v1_card_flex_item_description">
                {item.description}
              </p>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
