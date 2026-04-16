const data = [
  { title: "Plastic Saved", value: "120 kg" },
  { title: "Energy Saved", value: "340 kWh" },
  { title: "Waste Recycled", value: "89 kg" }
];

function Features() {
  return (
    <div className="container my-5">
      <div className="row">
        {data.map((item, index) => (
          <div className="col-md-4 mb-4" key={index}>
            <div className="card text-center shadow">
              <div className="card-body">
                <h5 className="card-title">{item.title}</h5>
                <p className="card-text">{item.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Features;
