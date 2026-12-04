export function JoinTopic({data, className = '', children}) {
  const {pcUrl, mbUrl, productTag, descList} = data;

  return (
    <div className={`ui-v1_join_topic ${className}`}>
      <picture>
        {pcUrl ? <source media="(min-width: 1024px)" srcSet={pcUrl} /> : null}
        <img className="ui-v1_join_topic_img" src={mbUrl || pcUrl} alt="" />
      </picture>
      {!data.isFacebook && !children ? (
        <a
          className="ui-v1_join_topic_text"
          href="https://www.instagram.com/vaporesso_global"
          target="_blank"
          rel="noreferrer"
          onClick={() => {
            window.open('https://www.instagram.com/vaporesso_global', '_blank');
          }}
        >
          <img
            className="ui-v1_join_topic_icon"
            src="https://cdn.shopify.com/s/files/1/0703/9873/8521/files/ig_icon_ui1.png?v=1776845930"
            alt="Instagram"
          />
          {descList?.length ? descList[0] || '' : 'Follow @vaporesso_global'}{' '}
          <span className="ui-v1_join_topic_product_tag">{productTag}</span>{' '}
          {descList?.length ? descList[1] || '' : 'for more information'}
        </a>
      ) : null}
      {children}
    </div>
  );
}
