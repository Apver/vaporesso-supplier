import {useState, useEffect} from 'react';
export function ProductBrief({data, className = ''}) {
  const [pointList, setPointList] = useState([]);
  const {price, description, sellingPoint, salesList} = data;
  useEffect(() => {
    if (sellingPoint) {
      setPointList(sellingPoint.split('\n\n') || []);
    }
  }, [sellingPoint]);
  return (
    <div className={`ui-v1_product_brief ${className}`}>
      {price && (
        <div className="ui-v1_product_brief_msrp">
          MSRP:&nbsp;&nbsp;
          <span className="ui-v1_product_brief_msrp_price">{price}</span>
        </div>
      )}
      <div className="ui-v1_product_brief_description">{description}</div>
      {pointList && (
        <div className="ui-v1_product_brief_points">
          {pointList.map((point, index) => (
            <div className="ui-v1_product_brief_point_item" key={index}>
              • {point}
            </div>
          ))}
        </div>
      )}
      {salesList && (
        <div className="ui-v1_product_brief_points ui-v1_product_brief_sales">
          {salesList.map((sale, index) => (
            <div className="ui-v1_product_brief_sale_item" key={index}>
              <img
                className="ui-v1_product_brief_sale_item_img"
                src={sale.imgUrl}
                alt={sale.imgAlt || ''}
              />
              <div className="ui-v1_product_brief_sale_item_desc">
                {sale.desc}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
