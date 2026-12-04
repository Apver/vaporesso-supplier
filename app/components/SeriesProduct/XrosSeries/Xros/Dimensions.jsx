export function Dimensions({className, data}) {
  return (
    <div className={`ui-v1_dimensions ${className}`}>
      <h2 className="ui-v1_title">Dimensions</h2>
      <div className="ui-v1_dimensions_box">
        {data.map((item) => (
          <div key={item.id} className="ui-v1_dimensions_item">
            <img
              className="ui-v1_dimensions_item_image"
              src={item.imgUrl}
              alt={item.imgAlt || ''}
            />
            <p className="ui-v1_dimensions_item_title">{item.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
