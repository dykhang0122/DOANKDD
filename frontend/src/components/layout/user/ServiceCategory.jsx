const ServiceCategory = ({ title, children }) => {
  return (
    <section className="mb-16">
      <h2 className="text-2xl font-semibold mb-8 relative inline-block">
        {title}
        <div className="absolute -bottom-2 left-0 w-12 h-1 bg-techmate-purple"></div>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">{children}</div>
    </section>
  );
};

export default ServiceCategory;
