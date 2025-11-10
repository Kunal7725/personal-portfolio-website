import React from 'react';

const Services = () => {
  const services = [
    {
      title: "Web Development",
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut eligendi soluta est veniam sequi nemo.",
      image: "web (1).svg"
    },
    {
      title: "App Development",
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut eligendi soluta est veniam sequi nemo.",
      image: "app.svg"
    },
    {
      title: "Digital Marketing",
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut eligendi soluta est veniam sequi nemo.",
      image: "dm.svg"
    },
    {
      title: "Email Marketing",
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut eligendi soluta est veniam sequi nemo.",
      image: "seo.svg"
    }
  ];

  return (
    <section className="services" id="services">
      <p>SERVICES</p>
      <h1>Our Features & Services</h1>
      <hr />
      <div className="services-container">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <img src={service.image} alt={service.title} />
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;